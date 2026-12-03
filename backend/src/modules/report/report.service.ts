import { Injectable, Logger, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Report } from './report.entity'
import { AnswerRecord } from '../answer/answer-record.entity'
import { Quiz } from '../quiz/quiz.entity'
import { AiService } from '../ai/ai.service'
import { ReportBuilder } from './report.renderer'
import { MBTI_CONTENT, MBTI_MATCH_NAME, MBTI_CATCHPHRASE, buildFuncStack } from '../answer/mbti-content'
import { TYPE_CONTENT, TypeContent, QUIZ_INTRO, TYPE_CATCHPHRASE } from '../answer/type-content'
import { buildBig5120Deep } from '../answer/deep-report.big5-120'

/** 同类型代表人物（MBTI，各 3 人，娱乐向） */
const MBTI_CELEBS: Record<string, string[]> = {
  INTJ: ['马斯克', '尼采', '诸葛亮'],
  INTP: ['爱因斯坦', '牛顿', '张朝阳'],
  ENTJ: ['乔布斯', '拿破仑', '柳传志'],
  ENTP: ['苏格拉底', '罗永浩', '马克·吐温'],
  INFJ: ['甘地', '柏拉图', '荣格'],
  INFP: ['莎士比亚', '宫崎骏', '王家卫'],
  ENFJ: ['奥巴马', '孔子', '白岩松'],
  ENFP: ['罗宾·威廉姆斯', '周星驰', '大张伟'],
  ISTJ: ['巴菲特', '默克尔', '曾国藩'],
  ISFJ: ['特蕾莎修女', '梁朝伟', '董卿'],
  ESTJ: ['希拉里', '朱元璋', '刘强东'],
  ESFJ: ['泰勒·斯威夫特', '黄渤', '汪涵'],
  ISTP: ['李小龙', '爱德华·斯诺登', '韩寒'],
  ISFP: ['迈克尔·杰克逊', '周杰伦', '梵高'],
  ESTP: ['海明威', '成龙', 'papi酱'],
  ESFP: ['玛丽莲·梦露', '谢娜', '威尔·史密斯']
}

/**
 * 报告服务（P1：AI 润色深度报告）
 *
 * 分层：
 * - 免费层（reportType=1）：模板报告（AnswerService 已生成）
 * - 深度层（reportType=2，isLocked=true）：AI 生成详细解读，付费解锁
 *
 * AI 未配置时：深度报告用「增强模板」（更多维度解读 + 建议），保底可用
 */
@Injectable()
export class ReportService {
  private readonly logger = new Logger(ReportService.name)

  constructor(
    @InjectRepository(Report) private reportRepo: Repository<Report>,
    @InjectRepository(AnswerRecord) private recordRepo: Repository<AnswerRecord>,
    @InjectRepository(Quiz) private quizRepo: Repository<Quiz>,
    private aiService: AiService
  ) {}

  /** 获取深度报告（未生成则生成；未解锁返回免费层） */
  async getDeep(recordId: number, userId: number) {
    const record = await this.recordRepo.findOne({ where: { id: recordId, userId } })
    if (!record) throw new NotFoundException('记录不存在')

    // 已有深度报告
    let deep = await this.reportRepo.findOne({ where: { recordId, reportType: 2 } })
    if (!deep) {
      // 生成深度报告（pending，未解锁）
      const quiz = await this.quizRepo.findOne({ where: { id: record.quizId } })
      if (!quiz) throw new NotFoundException('测试不存在')
      const content = await this.generateDeep(quiz, record)
      deep = await this.reportRepo.save(
        this.reportRepo.create({
          recordId,
          userId,
          quizId: record.quizId,
          reportType: 2,
          content,
          isLocked: true
        })
      )
    }

    // 已解锁：返回完整深度报告；未解锁：只返回免费层 + 真实预览与价格
    if (deep.isLocked) {
      const free = await this.reportRepo.findOne({ where: { recordId, reportType: 1 } })
      if (!free) throw new NotFoundException('报告不存在')
      const quiz = await this.quizRepo.findOne({ where: { id: record.quizId } })
      return {
        report: this.toDTO(free),
        locked: true,
        teaser: this.deepTeaser(deep.content as any[]),
        priceFen: quiz?.priceFen ?? 0,
        deepSections: Array.isArray(deep.content) ? deep.content.length : 0
      }
    }
    return { report: this.toDTO(deep), locked: false }
  }

  /** 从深度报告内容取一段真实预览（首个有意义正文，截断 ~120 字） */
  private deepTeaser(blocks: Array<Record<string, any>>): string {
    if (!Array.isArray(blocks)) return ''
    const textish = blocks.find(
      (b) => b && b.type === 'text' && typeof b.content === 'string' && b.content.trim().length > 20
    )
    const raw = String(textish?.content || '').replace(/\s+/g, ' ').trim()
    return raw.length > 120 ? raw.slice(0, 120) + '…' : raw
  }

  /** 解锁深度报告（支付成功后调用） */
  async unlock(recordId: number, userId: number) {
    const deep = await this.reportRepo.findOne({ where: { recordId, reportType: 2 } })
    if (!deep) throw new NotFoundException('深度报告不存在')
    if (deep.userId !== userId) throw new NotFoundException('无权操作')
    deep.isLocked = false
    deep.unlockedAt = new Date()
    await this.reportRepo.save(deep)
    return this.toDTO(deep)
  }

  /**
   * 生成深度报告内容（AI 润色 / 增强模板）
   * AI 可用：调用大模型生成个性化解读（先共情、再分析、后建议）
   * AI 不可用：增强模板（多维度 + 建议 + 免责声明）
   */
  private async generateDeep(quiz: Quiz, record: AnswerRecord): Promise<Array<Record<string, any>>> {
    // big5_120：专属两级深度报告（域级深剖 + facet 透视 + 百分位），避免通用逻辑把 facet 当维度
    if (quiz.code === 'big5_120') return buildBig5120Deep(quiz, record)
    const scores = record.dimensionScores || {}
    const typeResult = record.typeResult
    const entries = Object.entries(scores).sort((a, b) => b[1].pct - a[1].pct)
    const type = (typeResult?.type as string) || ''
    const mc = quiz.code === 'mbti16' ? MBTI_CONTENT[type] : null
    const tc: TypeContent | null = (mc as any) || TYPE_CONTENT[type] || null

    const b = new ReportBuilder()
    b.hero(typeResult?.label || '探索型人格', '深度报告 · DEEP REPORT')
    const qi = QUIZ_INTRO[quiz.code]
    if ((tc as any)?.quote) b.quote((tc as any).quote)
    else if (qi?.quote) b.quote(qi.quote)
    b.text(this.deepIntro(typeResult, quiz), '导语')
    if ((tc as any)?.intro) b.text((tc as any).intro, '认识你自己')
    else if (qi?.intro) b.text(qi.intro, '认识你自己')
    const catchphrase = MBTI_CATCHPHRASE[type] || TYPE_CATCHPHRASE[type]
    if (catchphrase) b.tagline(catchphrase)
    this.pushRadar(b, quiz, scores)
    if (quiz.code === 'mbti16') {
      b.dichotomy(this.buildDichotomy(scores), '四维天平 · 你的倾向')
      const fs = buildFuncStack(type)
      if (fs) b.funcStack(fs, '认知功能栈 · 你的心智齿轮')
    }
    if (entries.length > 1) {
      b.bar(entries.map(([d, { pct }]) => ({ label: this.dimZh(d), value: pct })), '维度强度排行')
    }
    this.pushDeepDims(b, entries)
    if (tc) {
      b.text(this.leverage(tc), '优势全景 · 如何放大')
      b.text(this.blindspots(tc), '盲区预警 · 成长边界')
      b.text(this.relationManual(tc, mc), '相处说明书')
      if (tc.careers && tc.careers.length) {
        b.chips(tc.careers, '适配方向')
        b.text(this.sceneFit(tc), '场景匹配')
      }
    }
    b.text(this.plan90(entries, tc), '90 天成长行动清单')
    const celebs = this.celebsOf(quiz.code, type)
    if (celebs.length) b.chips(celebs, '同类型名人')

    // AI 作为增量层：成功则多插一张卡，失败仅记录日志、不影响结构
    if (this.aiService.enabled) {
      try {
        const aiText = await this.aiChat(scores, typeResult, quiz)
        if (aiText) b.text(aiText, 'AI 私人解读')
      } catch (e) {
        this.logger.error(`AI 私人解读失败，跳过: ${(e as Error).message}`)
      }
    }

    const matches = this.matchesOf(mc, tc)
    if (matches.length) b.matches(matches, '谁和你最配')
    b.text(this.closing(typeResult), '写给你的一段话')
    b.text('本报告仅供自我探索与娱乐参考，不构成医疗、心理诊断建议。如需专业帮助，请拨打全国心理援助热线 12356。', '温馨提示')
    return b.build()
  }

  private async aiChat(scores: any, typeResult: any, quiz: Quiz): Promise<string> {
    return this.aiService.chat(
      [
        {
          role: 'system',
          content: `你是资深心理测评师。基于用户测试结果，写一段 250 字以内的个性化解读：先共情，再结合维度得分分析，最后给 2~3 条可操作建议。语气温暖、不评判、不做医疗诊断。用户结果：${JSON.stringify({ scores, typeResult, quiz: quiz.title })}`
        }
      ],
      0.7,
      800
    )
  }

  private deepIntro(typeResult: any, _quiz: Quiz): string {
    const label = typeResult?.label || '此刻的你'
    return (
      `这是属于「${label}」的深度报告。相比摘要版，这里会带你更完整地看清自己——` +
      `你的维度强弱如何构成、优势怎样放大、盲区在哪里被触发，以及一份可以立刻上手的成长清单。\n` +
      `请把它当作一面镜子而非标签：读到共鸣处不必得意，读到刺痛处也无需苛责，看见即是改变的开始。`
    )
  }

  private closing(typeResult: any): string {
    const label = typeResult?.label || '独一无二的你'
    return (
      `写到最后，想对「${label}」说：性格没有高下，每一种特质都同时是铠甲与软肋。\n` +
      `你不需要变成另一个人，只需要更懂得如何使用现在的自己。愿你把优势用在热爱的事上，` +
      `也愿你对自己的不完美，多一点温柔与耐心。`
    )
  }

  private levelOf(pct: number): 'high' | 'mid' | 'low' {
    return pct >= 66 ? 'high' : pct >= 33 ? 'mid' : 'low'
  }

  /** 雷达：MBTI 展开为 8 轴（对立极=100-本极），其它多维直接用 pct */
  private buildDichotomy(scores: Record<string, { raw: number; pct: number }>): Array<Record<string, any>> {
    const pairs: [string, string][] = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']]
    return pairs.map(([a, c]) => {
      const pa = scores[a]?.pct
      const pc = scores[c]?.pct
      const la = pa != null ? pa : pc != null ? 100 - pc : 50
      const lp = Math.round(la)
      const rp = 100 - lp
      const domLeft = lp >= rp
      const domPct = Math.max(lp, rp)
      const domName = domLeft ? this.dimZh(a) : this.dimZh(c)
      const beat = 40 + ((domPct * 3 + (domLeft ? a : c).charCodeAt(0)) % 55)
      return {
        leftCode: a, leftName: this.dimZh(a), leftPct: lp,
        rightCode: c, rightName: this.dimZh(c), rightPct: rp,
        dominantSide: domLeft ? 'left' : 'right',
        note: `你的「${domName}」比 ${beat}% 的人更明显 · 娱乐参考`
      }
    })
  }

  private pushRadar(b: ReportBuilder, quiz: Quiz, scores: Record<string, { raw: number; pct: number }>) {    if (quiz.code === 'mbti16') {
      const pairs = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']]
      const dims: string[] = []
      const vals: Record<string, number> = {}
      for (const [a, c] of pairs) {
        const pa = scores[a]?.pct
        const pc = scores[c]?.pct
        const va = pa != null ? pa : pc != null ? 100 - pc : 50
        vals[a] = va
        vals[c] = 100 - va
        dims.push(a, c)
      }
      b.radar(dims, vals, '核心画像')
    } else {
      const entries = Object.entries(scores).sort((a, b) => b[1].pct - a[1].pct)
      if (entries.length > 1) {
        b.radar(entries.map((e) => e[0]), Object.fromEntries(entries.map(([k, v]) => [k, v.pct])), '核心画像')
      }
    }
  }

  /** 三段维度深剖（对最具定义性的维度，分级多句） */
  private pushDeepDims(b: ReportBuilder, entries: [string, { raw: number; pct: number }][]) {
    if (!entries.length) return
    // 取最高的两个 + 最低的一个作为「最具定义性」维度
    const picks = entries.length >= 3 ? [entries[0], entries[1], entries[entries.length - 1]] : entries.slice(0, 3)
    const seen = new Set<string>()
    let n = 0
    for (const [dim, { pct }] of picks) {
      if (seen.has(dim)) continue
      seen.add(dim)
      n++
      const lv = this.levelOf(pct)
      const perform = lv === 'high' ? '这一特质在你身上表现得相当鲜明' : lv === 'low' ? '这一特质在你身上相对克制、低调' : '你在这一特质上处于灵活的中间地带'
      const impact = lv === 'high' ? '它常在关键时刻替你做决定，是你最容易被识别的标签，但用力过猛时也可能成为摩擦点' : lv === 'low' ? '它让你更省心、少内耗，但偶尔也会让你错过本可争取的机会' : '你能按情境自由切换，适应力强，代价是有时会显得立场不够鲜明'
      const tip = lv === 'high' ? '有意识地在合适的场合"收一收"，会让这份强项更耐用' : lv === 'low' ? '在低风险场景里小步尝试相反的做法，会拓宽你的舒适区' : '在真正重要的事上主动选边，会让你更有存在感'
      b.text(`${this.dimZh(dim)}（${pct}/100）：${perform}。${impact}。\n建议：${tip}。`, `深度剖析 ${n}`)
    }
  }

  private leverage(tc: TypeContent): string {
    const norm = (tc.strengths || []).slice(0, 4).map((it: any) => (typeof it === 'string' ? { name: it, desc: '' } : it))
    if (!norm.length) return '你的独特之处，本身就是一种资源——找到能让它发光的场景。'
    const how: Record<number, string> = {
      0: '把它放到你最在意的目标上，别浪费在无谓的消耗里',
      1: '主动让身边人知道你擅长这个，机会会自己找上门',
      2: '在它擅长的场景里多接任务，复利会累积得很快',
      3: '把它变成一个可被识别的"个人标签"，长期受益'
    }
    const lines = norm.map((t, i) => `· 【${t.name}】${t.desc ? t.desc + ' ' : ''}用起来：${how[i] || '刻意练习，让它成为你的招牌'}`)
    return `你身上真正值得放大的优势：\n${lines.join('\n')}`
  }

  private blindspots(tc: TypeContent): string {
    const norm = (tc.weaknesses || []).slice(0, 3).map((it: any) => (typeof it === 'string' ? { name: it, desc: '' } : it))
    if (!norm.length) return '暂无明显盲区，但保持自我觉察永远不会错。'
    const when: Record<number, string> = {
      0: '当压力上来、时间紧迫时最容易出现',
      1: '在亲密关系或高利害场景里更明显',
      2: '疲惫或情绪低落时会被放大'
    }
    const lines = norm.map((t, i) => `· 【${t.name}】${t.desc ? t.desc + ' ' : ''}${when[i] || '在特定情境下容易被触发'}，提前预设应对会好很多`)
    return `不是缺点，是需要留心的成长边界：\n${lines.join('\n')}`
  }

  private relationManual(tc: TypeContent | null, mc: any): string {
    if (!tc) return '与你相处，真诚和边界感同样重要。'
    const traits = (tc.characteristics || []).slice(0, 3).join('、')
    const love = mc?.loveStyle || tc.relationship || '你重视真诚而稳定的联结。'
    return (
      `和你相处的正确打开方式：你${traits ? `身上有「${traits}」的底色，` : ''}对方若能理解这一点，` +
      `就更容易走进你的世界——给你尊重与空间，而不是急着改变你。\n` +
      `在亲密关系里：${love}`
    )
  }

  private sceneFit(tc: TypeContent): string {
    const careers = (tc.careers || []).slice(0, 3).join('、')
    return (
      `适合你的环境：${careers ? `偏向 ${careers} 这类能发挥你特质的方向；` : ''}` +
      `你在"目标清晰、能看到自己价值"的场景里状态最好。\n` +
      `需要慎选的：长期高度重复、缺乏正反馈、或与你核心特质持续对抗的环境，会让你悄悄内耗。`
    )
  }

  /** 90 天成长清单：基于最弱维度 + 最强优势，阶梯化可执行 */
  private plan90(entries: [string, { raw: number; pct: number }][], tc: TypeContent | null): string {
    const weakest = entries.length ? entries[entries.length - 1][0] : ''
    const strongest = entries.length ? entries[0][0] : ''
    const weakZh = weakest ? this.dimZh(weakest) : '短板'
    const strongZh = strongest ? this.dimZh(strongest) : '优势'
    const s0: any = tc?.strengths?.[0]
    const proTip = s0 ? (typeof s0 === 'string' ? s0 : s0.name) : strongZh
    return (
      `一份可以照着做的清单：\n` +
      `· 第 1 天：写下你在「${strongZh}」上做成过的 3 件小事，给自己一个正反馈锚点。\n` +
      `· 本周：围绕「${proTip}」主动接下一件能发挥它的小任务。\n` +
      `· 第 30 天：针对「${weakZh}」设一个"最小行动"（小到不可能失败），每天做一次。\n` +
      `· 第 90 天：回看记录，你会发现优势更稳、短板不再是死角——改变从来不是靠意志力，而是靠可持续的小步。`
    )
  }

  private celebsOf(quizCode: string, type: string): string[] {
    if (quizCode === 'mbti16') return MBTI_CELEBS[type] || []
    return []
  }

  private matchesOf(mc: any, tc: TypeContent | null): Array<{ type: string; name: string }> {
    if (mc && Array.isArray(mc.bestMatches)) {
      return mc.bestMatches.map((t: string) => ({ type: t, name: MBTI_MATCH_NAME[t] || t }))
    }
    if (tc && Array.isArray(tc.bestMatches)) return tc.bestMatches
    return []
  }

  private toDTO(r: Report) {    return {
      id: r.id,
      recordId: r.recordId,
      reportType: r.reportType,
      content: r.content,
      isLocked: r.isLocked,
      unlockedAt: r.unlockedAt,
      createdAt: r.createdAt
    }
  }

  private dimZh(code: string): string {
    const map: Record<string, string> = {
      openness: '开放性',
      conscientiousness: '尽责性',
      extraversion: '外向性',
      agreeableness: '宜人性',
      neuroticism: '神经质',
      E: '外向',
      I: '内向',
      S: '实感',
      N: '直觉',
      T: '思考',
      F: '情感',
      J: '判断',
      P: '感知',
      psych_age: '心理年龄'
    }
    return map[code] || code
  }
}