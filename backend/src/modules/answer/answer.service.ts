import { BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, In } from 'typeorm'
import { v4 as uuidv4 } from 'uuid'
import { AnswerRecord } from './answer-record.entity'
import { Quiz } from '../quiz/quiz.entity'
import { Question } from '../question/question.entity'
import { Option } from '../question/option.entity'
import { Dimension } from '../quiz/dimension.entity'
import { Report } from '../report/report.entity'
import { ScoringEngine, AnswerInput, QuestionWithOptions } from './scoring.engine'
import { buildSynthesis, SynthRecord } from './synthesis.builder'
import { mapMbti16, mapPsychAge, mapGenericType, mapBrainAge, mapClinical, mapAttachment, mapIndex, mapCombo, mapProfile } from './type-mapping'
import { MODULE_BY_CODE } from './dimension.dict'
import { buildFreeReport } from './free-report.builder'
import { computeBig5120Norm, extractDemographics } from './norm/big5-120.norm-apply'

@Injectable()
export class AnswerService {
  private readonly logger = new Logger(AnswerService.name)

  constructor(
    @InjectRepository(AnswerRecord) private recordRepo: Repository<AnswerRecord>,
    @InjectRepository(Quiz) private quizRepo: Repository<Quiz>,
    @InjectRepository(Question) private questionRepo: Repository<Question>,
    @InjectRepository(Option) private optionRepo: Repository<Option>,
    @InjectRepository(Dimension) private dimensionRepo: Repository<Dimension>,
    @InjectRepository(Report) private reportRepo: Repository<Report>,
    private scoring: ScoringEngine
  ) {}

  /** 创建答题会话（开始测试） */
  async start(userId: number, quizId: number) {
    const quiz = await this.quizRepo.findOne({ where: { id: quizId } })
    if (!quiz) throw new NotFoundException('测试不存在')

    const record = this.recordRepo.create({ userId, quizId, status: 0 })
    await this.recordRepo.save(record)
    return { recordId: record.id }
  }
  // __APPEND_SUBMIT__

  /** 提交答案：计分 → 类型映射 → 高危检测 → 生成报告（免费层） */
  async submit(userId: number, recordId: number, answers: AnswerInput) {
    const record = await this.recordRepo.findOne({ where: { id: recordId, userId } })
    if (!record) throw new NotFoundException('记录不存在')
    if (record.status === 1) throw new BadRequestException('该记录已提交')

    // 1. 加载题目 + 选项（含计分，服务端计算）
    const questions = await this.questionRepo.find({
      where: { quizId: record.quizId },
      order: { sortOrder: 'ASC' }
    })
    const qIds = questions.map((q) => q.id)
    const options = qIds.length ? await this.optionRepo.find({ where: { questionId: In(qIds) } }) : []
    const qws: QuestionWithOptions[] = questions.map((q) => ({
      question: q,
      options: options.filter((o) => o.questionId === q.id).sort((a, b) => a.sortOrder - b.sortOrder)
    }))

    const quiz = await this.quizRepo.findOne({ where: { id: record.quizId } })
    if (!quiz) throw new NotFoundException('测试不存在')

    // 2. 计分（根据量表 code 选择策略）
    const result = this.scoring.execute('sum_dimension', answers, qws)

    // 3. 归一化 pct（0~100）：基于维度配置的 min/max
    const dimensions = await this.dimensionRepo.find({ where: { quizId: record.quizId } })
    const dimMap = new Map(dimensions.map((d) => [d.code, d]))
    const dimensionScores: Record<string, { raw: number; pct: number }> = {}
    for (const [dim, { raw }] of Object.entries(result.dimensionScores)) {
      const cfg = dimMap.get(dim)
      if (cfg && cfg.maxScore > cfg.minScore) {
        const pct = Math.round(((raw - cfg.minScore) / (cfg.maxScore - cfg.minScore)) * 100)
        dimensionScores[dim] = { raw, pct: Math.min(100, Math.max(0, pct)) }
      } else {
        dimensionScores[dim] = { raw, pct: Math.min(100, Math.max(0, raw)) }
      }
    }

    // 4. 类型映射（由注册表的 mapping 策略驱动，新增 generic 测试无需改这里）
    let typeResult = result.typeResult || null
    const strat = MODULE_BY_CODE.get(quiz.code)?.mapping || 'generic'
    if (strat === 'mbti16') {
      typeResult = mapMbti16(dimensionScores)
    } else if (strat === 'psych_age') {
      typeResult = mapPsychAge(dimensionScores)
    } else if (strat === 'brain_age') {
      typeResult = mapBrainAge(dimensionScores)
    } else if (strat === 'generic') {
      const types = MODULE_BY_CODE.get(quiz.code)?.types
      if (types) typeResult = mapGenericType(dimensionScores, types)
    } else if (strat === 'clinical') {
      typeResult = mapClinical(dimensionScores, MODULE_BY_CODE.get(quiz.code)?.levels)
    } else if (strat === 'attachment') {
      typeResult = mapAttachment(dimensionScores, MODULE_BY_CODE.get(quiz.code)?.types)
    } else if (strat === 'index') {
      const mod = MODULE_BY_CODE.get(quiz.code)
      typeResult = mapIndex(dimensionScores, mod?.indexBands, mod?.indexName)
    } else if (strat === 'combo') {
      const mod = MODULE_BY_CODE.get(quiz.code)
      typeResult = mapCombo(dimensionScores, mod?.types, mod?.comboHidden)
    } else if (strat === 'profile') {
      const mod = MODULE_BY_CODE.get(quiz.code)
      typeResult = mapProfile(dimensionScores, mod?.types, mod?.prototypes)
    } else if (strat === 'big5_120') {
      // 大五完整版：结合性别/年龄常模，把 pct 从「量表内相对位置」升级为「人群百分位」。
      // 缺人口学或年龄非法 → 降级：保留上面按 min/max 归一化的 pct，并标记 norm=null。
      const demo = extractDemographics(answers)
      if (demo) {
        const normed = computeBig5120Norm(dimensionScores, demo)
        for (const [code, v] of Object.entries(normed.scores)) dimensionScores[code] = v
        typeResult = { norm: normed.meta }
      } else {
        typeResult = { norm: null }
      }
    }
    // big5：无类型，保持 typeResult=null

    // 5. 保存记录（答案快照）
    record.answers = answers
    record.dimensionScores = dimensionScores
    record.typeResult = typeResult
    record.status = 1
    record.submittedAt = new Date()
    // 临床量表高严重度 → 置高危标记，前端复用 12356 关怀弹窗
    record.riskFlag = (typeResult as any)?.severity === 'high' ? 1 : result.riskFlag
    if (!record.shareToken) record.shareToken = uuidv4().replace(/-/g, '')
    await this.recordRepo.save(record)

    // 6. 生成免费报告（如果不存在）
    const existing = await this.reportRepo.findOne({ where: { recordId: record.id, reportType: 1 } })
    if (!existing) {
      const content = buildFreeReport(quiz, dimensionScores, typeResult)
      await this.reportRepo.save(
        this.reportRepo.create({
          recordId: record.id,
          userId,
          quizId: record.quizId,
          reportType: 1,
          content,
          isLocked: false
        })
      )
    }

    // 7. 更新热度
    quiz.hot += 1
    await this.quizRepo.save(quiz)

    this.logger.log(`用户 ${userId} 完成测试 ${record.quizId}，记录 ${record.id}`)
    return {
      id: record.id,
      quizId: record.quizId,
      status: record.status,
      dimensionScores: record.dimensionScores,
      typeResult: record.typeResult,
      riskFlag: record.riskFlag,
      shareToken: record.shareToken,
      submittedAt: record.submittedAt
    }
  }
  // __APPEND_QUERIES__

  /** 我的历史 */
  async history(userId: number, page: number, pageSize: number) {
    const [list, total] = await this.recordRepo.findAndCount({
      where: { userId, status: 1 },
      order: { submittedAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize
    })
    const quizIds = [...new Set(list.map((r) => r.quizId))]
    const quizzes = quizIds.length ? await this.quizRepo.find({ where: { id: In(quizIds) } }) : []
    const qmap = new Map(quizzes.map((q) => [q.id, q]))
    return {
      list: list.map((r) => ({
        id: r.id,
        quizId: r.quizId,
        quizCode: qmap.get(r.quizId)?.code || '',
        quizTitle: qmap.get(r.quizId)?.title || '未命名测试',
        status: r.status,
        dimensionScores: r.dimensionScores,
        typeResult: r.typeResult,
        resultSummary: r.resultSummary,
        riskFlag: r.riskFlag,
        submittedAt: r.submittedAt
      })),
      total
    }
  }

  /** 单条记录详情 */
  async detail(userId: number, id: number) {
    const record = await this.recordRepo.findOne({ where: { id, userId } })
    if (!record) throw new NotFoundException('记录不存在')
    return record
  }

  /**
   * 综合人格档案（人生推演）：聚合用户每种测试的最新一条已完成记录，融合成跨框架报告。
   * level: 0=无数据，1=初始画像（单测试），2=完整推演（≥2 测试）
   */
  async synthesis(userId: number) {
    const records = await this.recordRepo.find({
      where: { userId, status: 1 },
      order: { submittedAt: 'DESC' }
    })
    // 按 quizId 去重取最新（已按 submittedAt DESC 排序，首次出现即最新）
    const latestByQuiz = new Map<number, AnswerRecord>()
    for (const r of records) {
      if (!latestByQuiz.has(r.quizId)) latestByQuiz.set(r.quizId, r)
    }
    const unique = [...latestByQuiz.values()]
    const completedCount = unique.length

    if (completedCount === 0) {
      return { level: 0, blocks: [], completedCount: 0, quizCodes: [] }
    }

    const quizzes = await this.quizRepo.find({ where: { id: In([...latestByQuiz.keys()]) } })
    const qmap = new Map(quizzes.map((q) => [q.id, q]))
    const synthRecords: SynthRecord[] = unique.map((r) => ({
      quizCode: qmap.get(r.quizId)?.code || '',
      quizTitle: qmap.get(r.quizId)?.title || '未命名测试',
      dimensionScores: r.dimensionScores,
      typeResult: r.typeResult
    }))
    const quizCodes = synthRecords.map((r) => r.quizCode).filter(Boolean)
    const level = completedCount >= 2 ? 2 : 1
    const blocks = buildSynthesis(synthRecords, level)
    return { level, blocks, completedCount, quizCodes }
  }
}
