import { Controller, Get, Param, Query, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, In } from 'typeorm'
import { Quiz } from './quiz.entity'
import { Question } from '../question/question.entity'
import { Option } from '../question/option.entity'

@Controller('quiz')
export class QuizController {
  constructor(
    @InjectRepository(Quiz) private quizRepo: Repository<Quiz>,
    @InjectRepository(Question) private questionRepo: Repository<Question>,
    @InjectRepository(Option) private optionRepo: Repository<Option>
  ) {}

  /** 首页列表（分类 + 热门） */
  @Get('list')
  async list(
    @Query('category') category?: string,
    @Query('hot') hot?: string,
    @Query('page') page = 1,
    @Query('pageSize') pageSize = 20
  ) {
    const qb = this.quizRepo
      .createQueryBuilder('q')
      .where('q.status = 1')
      .orderBy(hot === 'true' ? 'q.hot' : 'q.sort', 'DESC')
      .addOrderBy('q.id', 'DESC')
      .skip((page - 1) * pageSize)
      .take(pageSize)

    if (category) qb.andWhere('q.category = :category', { category })

    const [list, total] = await qb.getManyAndCount()

    // 批量统计题目数（避免 N+1）
    const quizIds = list.map((q) => q.id)
    const countMap = new Map<number, number>()
    if (quizIds.length) {
      const rows = await this.questionRepo
        .createQueryBuilder('q')
        .select('q.quizId', 'quizId')
        .addSelect('COUNT(*)', 'cnt')
        .where('q.quizId IN (:...quizIds)', { quizIds })
        .groupBy('q.quizId')
        .getRawMany()
      for (const r of rows) countMap.set(Number(r.quizId), Number(r.cnt))
    }

    return {
      list: list.map((q) => this.toListDTO(q, countMap.get(q.id) || 0)),
      total
    }
  }

  /** 测试详情 */
  @Get(':id')
  async detail(@Param('id') id: string) {
    const quiz = await this.quizRepo.findOne({ where: { id: Number(id) } })
    if (!quiz) throw new NotFoundException('测试不存在')
    const cnt = await this.questionRepo.count({ where: { quizId: quiz.id } })
    return {
      ...this.toListDTO(quiz, cnt),
      about: (quiz.config as any)?.about || null,
      seriesPeers: await this.buildSeriesPeers(quiz)
    }
  }

  /** 同系列其它档（同 series.key、排除自身、按 order 排序，精简字段） */
  private async buildSeriesPeers(quiz: Quiz) {
    const key = (quiz.config as any)?.series?.key
    if (!key) return []
    const all = await this.quizRepo.find({ where: { status: 1 } })
    const peers = all.filter((q) => q.id !== quiz.id && (q.config as any)?.series?.key === key)
    if (!peers.length) return []
    const counts = await this.questionRepo
      .createQueryBuilder('q')
      .select('q.quizId', 'quizId')
      .addSelect('COUNT(*)', 'cnt')
      .where('q.quizId IN (:...ids)', { ids: peers.map((p) => p.id) })
      .groupBy('q.quizId')
      .getRawMany()
    const cntMap = new Map<number, number>(counts.map((r) => [Number(r.quizId), Number(r.cnt)]))
    return peers
      .map((p) => {
        const cnt = cntMap.get(p.id) || 0
        return {
          id: p.id,
          title: p.title,
          subtitle: p.subtitle,
          tier: (p.config as any)?.series?.tier || null,
          order: (p.config as any)?.series?.order ?? 99,
          questionCount: cnt,
          estimatedMinutes: this.estMinutes(p, cnt)
        }
      })
      .sort((a, b) => a.order - b.order)
  }

  /** 获取题目（含选项，选项带计分，前端只渲染 content） */
  @Get(':id/questions')
  async questions(@Param('id') id: string) {
    const quiz = await this.quizRepo.findOne({ where: { id: Number(id) } })
    if (!quiz) throw new NotFoundException('测试不存在')

    const questions = await this.questionRepo.find({
      where: { quizId: quiz.id },
      order: { sortOrder: 'ASC' }
    })

    const qIds = questions.map((q) => q.id)
    const options = qIds.length ? await this.optionRepo.find({ where: { questionId: In(qIds) } }) : []
    const optMap = new Map<number, Option[]>()
    for (const o of options) {
      if (!optMap.has(o.questionId)) optMap.set(o.questionId, [])
      optMap.get(o.questionId)!.push(o)
    }

    return {
      quiz: this.toListDTO(quiz),
      config: quiz.config,
      questions: questions.map((q) => ({
        id: q.id,
        content: q.content,
        qtype: q.qtype,
        dimensionCode: q.dimensionCode,
        isSensitive: q.isSensitive,
        sortOrder: q.sortOrder,
        // 选项只暴露 id/content（计分留在服务端，防作弊/防泄露）
        options: (optMap.get(q.id) || [])
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map((o) => ({ id: o.id, content: o.content }))
      }))
    }
  }

  /** 列表 DTO（不含冗余字段） */
  private toListDTO(q: Quiz, questionCount: number = 0) {
    return {
      id: q.id,
      code: q.code,
      title: q.title,
      subtitle: q.subtitle,
      description: q.description,
      coverUrl: q.coverUrl,
      category: q.category,
      questionMode: q.questionMode,
      isDyadic: q.isDyadic,
      isFree: q.isFree,
      priceFen: q.priceFen,
      hot: q.hot,
      // 可信度分层（科学量表 / 趣味娱乐），缺省 fun
      credibility: (q.config as any)?.credibility === 'science' ? 'science' : 'fun',
      // 系列分档（同 key 为同系列，quick/full）；无则 null
      series: (q.config as any)?.series || null,
      // 题目数与预计时长（config 声明优先，否则按题数估算）
      questionCount,
      estimatedMinutes: this.estMinutes(q, questionCount),
      // 上线时间（供首页「最新上线」分区与「新」标使用）
      createdAt: q.createdAt
    }
  }

  /** 预计时长：config.estimatedMinutes 优先；否则按 2 题/分钟兜底估算 */
  private estMinutes(q: Quiz, questionCount: number): number {
    const declared = Number((q.config as any)?.estimatedMinutes)
    if (Number.isFinite(declared) && declared > 0) return Math.round(declared)
    return Math.max(1, Math.round(questionCount / 2))
  }
}