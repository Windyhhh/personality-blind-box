import { Controller, Post, Get, Body, Param, Req, UseGuards, BadRequestException, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { AiService, ChatMessage } from './ai.service'
import { AnswerRecord } from '../answer/answer-record.entity'
import { Quiz } from '../quiz/quiz.entity'
import { Report } from '../report/report.entity'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

/**
 * AI 对话式测评（P1 完整实现）
 * 流程：
 * 1. 开始（create）：加载量表 → AI 用「人设」引导，首条消息问第一题
 * 2. 聊天（chat）：用户自然回答 → AI 内部计分 → 返回回复/下一题/完成
 * 3. 完成（finish）：AI 输出结构化结果 → 落库 dimensionScores/typeResult → 生成报告
 */
@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(
    private aiService: AiService,
    @InjectRepository(AnswerRecord) private recordRepo: Repository<AnswerRecord>,
    @InjectRepository(Quiz) private quizRepo: Repository<Quiz>,
    @InjectRepository(Report) private reportRepo: Repository<Report>
  ) {}

  /** 开始 AI 对话式测评：创建答题记录 + 返回开场白 */
  @Post('start')
  async start(@Req() req: any, @Body() body: { quizId: number }) {
    const quiz = await this.quizRepo.findOne({ where: { id: body.quizId } })
    if (!quiz) throw new NotFoundException('测试不存在')
    if (quiz.questionMode !== 2) {
      throw new BadRequestException('该测试不是 AI 对话模式')
    }

    // 创建答题记录
    const record = this.recordRepo.create({
      userId: req.user.userId,
      quizId: quiz.id,
      mode: 2,
      status: 0
    })
    await this.recordRepo.save(record)

    // AI 人设（从 quiz.aiConfig 读取，或默认）
    const persona = quiz.aiConfig?.persona || this.defaultPersona(quiz)

    // 首次引导：AI 自我介绍 + 问第一个维度
    const greeting = await this.aiService.safeChat([
      { role: 'system', content: persona },
      { role: 'user', content: '请用一段话介绍自己，并问出第一道探索性问题。' }
    ])

    return {
      recordId: record.id,
      quizTitle: quiz.title,
      greeting: greeting || this.defaultGreeting(quiz),
      persona: quiz.aiConfig?.persona || null
    }
  }

  /** 发送消息（对话进行中） */
  @Post('chat')
  async chat(
    @Req() req: any,
    @Body() body: { recordId: number; message: string; history?: ChatMessage[] }
  ) {
    const record = await this.recordRepo.findOne({ where: { id: body.recordId, userId: req.user.userId } })
    if (!record) throw new NotFoundException('记录不存在')
    if (record.status === 1) throw new BadRequestException('该测评已完成')

    const quiz = await this.quizRepo.findOne({ where: { id: record.quizId } })
    if (!quiz) throw new NotFoundException('测试不存在')
    const persona = quiz.aiConfig?.persona || this.defaultPersona(quiz)

    const result = await this.aiService.assessDialogue(
      persona,
      body.history || [],
      body.message
    )

    // 高危：返回固定话术并标记
    if (result.riskFlag === 1) {
      record.riskFlag = 1
      await this.recordRepo.save(record)
      return { reply: result.reply, riskFlag: 1, finished: false }
    }

    // 完成：落库 + 生成报告
    if (result.finished) {
      record.dimensionScores = this.toDimensionScores(result.scores)
      record.status = 1
      record.submittedAt = new Date()
      if (!record.shareToken) record.shareToken = `ai_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
      await this.recordRepo.save(record)

      // 生成免费报告
      await this.ensureReport(record.id, req.user.userId, quiz.id, record.dimensionScores)
    } else {
      // 保存进度（答案快照）
      record.answers = { ...(record.answers || {}), [String(Date.now())]: { text: body.message } }
      await this.recordRepo.save(record)
    }

    return {
      reply: result.reply,
      riskFlag: result.riskFlag,
      finished: result.finished,
      scores: result.scores
    }
  }

  /** 查询 AI 测评进度 */
  @Get('progress/:recordId')
  async progress(@Req() req: any, @Param('recordId') recordId: string) {
    const record = await this.recordRepo.findOne({
      where: { id: Number(recordId), userId: req.user.userId }
    })
    if (!record) throw new NotFoundException('记录不存在')
    return { status: record.status, finished: record.status === 1 }
  }

  /** 生成免费报告（AI 结果汇总） */
  private async ensureReport(recordId: number, userId: number, quizId: number, scores: any) {
    const existing = await this.reportRepo.findOne({ where: { recordId, reportType: 1 } })
    if (existing) return

    const dims = Object.entries(scores || {})
      .map(([k, v]: [string, any]) => ({ label: this.dimZh(k), value: v.pct || 0 }))
      .sort((a, b) => b.value - a.value)

    const content: Array<Record<string, any>> = [
      {
        type: 'hero',
        label: dims[0]?.label ? `${dims[0].label}型人格` : '探索型人格',
        subtitle: 'AI 对话式测评结果'
      },
      {
        type: 'text',
        title: 'AI 解读',
        content: `根据你的自然语言回答，AI 分析出你的${dims.map((d) => d.label).join('、')}特征。你是一个独特而丰富的个体，这份结果仅供参考～`
      },
      ...dims.slice(0, 5).map((d) => ({
        type: 'text',
        title: d.label,
        content: `${d.label}：${d.value}/100（${d.value >= 66 ? '较高' : d.value >= 33 ? '中等' : '偏低'}）`
      })),
      {
        type: 'text',
        title: '免责声明',
        content: '本测试由 AI 生成，仅供自我探索与娱乐参考，不构成医疗、心理诊断建议。如需专业心理帮助，请拨打全国心理援助热线 12356。'
      }
    ]

    await this.reportRepo.save(
      this.reportRepo.create({
        recordId,
        userId,
        quizId,
        reportType: 1,
        content,
        isLocked: false
      })
    )
  }

  /** 构造维度得分（pct 0~100） */
  private toDimensionScores(scores: Record<string, number>) {
    const result: Record<string, { raw: number; pct: number }> = {}
    for (const [k, v] of Object.entries(scores)) {
      const pct = Math.max(0, Math.min(100, Math.round(v)))
      result[k] = { raw: pct, pct }
    }
    return result
  }

  /** 默认 AI 人设（先共情、再引导，参考壹心理范式） */
  private defaultPersona(quiz: Quiz): string {
    return `你是一位温暖、共情的心理测评师「心测师小暖」。
正在为用户做「${quiz.title}」的 AI 对话式测评。

【你的任务】
1. 用自然的对话引导用户，每次只问 1 个问题（从测量维度中选）
2. 对用户的回答先共情、再追问（参考：「我懂你的感觉…那当你遇到…时呢？」）
3. 在合适的时机（用户回答足够多后）输出结果

【输出格式要求】
- 对话中：只输出给用户看的自然语言，不要输出任何 JSON 或内部标记
- 测评完成时：输出严格 JSON 格式
{ "scores": {"维度1": 0-100, "维度2": 0-100}, "finished": true, "reply": "给用户的总结语" }

【安全红线】
- 检测到自伤/自杀倾向 → 立刻输出固定危机话术（系统会拦截，你只需停止追问）
- 不提供医疗诊断，强调「仅供参考」`
  }

  private defaultGreeting(quiz: Quiz): string {
    return `嗨～我是你的专属测评师小暖 🧡 欢迎来到「${quiz.title}」！
不用紧张，就像和朋友聊天一样，我们随便聊聊。先说说：你最近一次感到特别开心是什么时候？`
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