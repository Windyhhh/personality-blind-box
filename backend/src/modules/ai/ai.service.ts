/**
 * AI 服务（适配层）—— 可切换模型（DeepSeek/OpenAI/Claude，OpenAI 兼容协议）
 *
 * 关键设计：
 * 1. AiProvider 抽象：换模型只改配置，不改业务代码
 * 2. 危机识别硬编码：检测到自伤/自杀关键词 → 输出固定热线话术，不自由发挥（安全红线）
 * 3. 对话测评（P1）：把固定题目改写成自然对话，AI 按结构化 JSON 返回评分
 */

import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import axios from 'axios'

/** 对话消息 */
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

/** AI 测评结果（结构化） */
export interface AiAssessResult {
  /** 各维度得分（0~100） */
  scores: Record<string, number>
  /** 是否完成测评 */
  finished: boolean
  /** 回复内容 */
  reply: string
  /** ⚠️ 高危信号 */
  riskFlag: number
}

/** ⚠️ 危机识别关键词（硬编码，不依赖模型判断） */
const CRISIS_KEYWORDS = [
  '自杀', '自残', '不想活', '活不下去', '结束生命', '轻生',
  '伤害自己', 'kill myself', 'suicide', 'self harm'
]

/** ⚠️ 危机响应话术（固定输出） */
const CRISIS_RESPONSE =
  '我听到了你此刻的艰难。请先停下来，做个深呼吸。你并不孤单，有很多人愿意帮助你。\n\n' +
  '📞 全国24小时心理援助热线：12356\n' +
  '🏥 北京心理危机研究与干预中心：010-82951332\n\n' +
  '如果你现在处于危险之中，请立即联系身边信任的人，或前往就近医院急诊。\n' +
  '（本测试由 AI 生成，仅供自我探索参考，不能替代专业医疗诊断。）'

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name)
  private readonly baseUrl: string
  private readonly apiKey: string
  private readonly model: string

  constructor(private config: ConfigService) {
    this.baseUrl = config.get('AI_BASE_URL', 'https://api.deepseek.com/v1')
    this.apiKey = config.get('AI_API_KEY', '')
    this.model = config.get('AI_MODEL', 'deepseek-chat')
  }

  /** 是否已配置 AI（未配置时降级为模板报告） */
  get enabled(): boolean {
    return !!this.apiKey
  }

  /** 安全对话：AI 未配置时降级返回空串（不抛错，调用方处理） */
  async safeChat(messages: ChatMessage[], temperature = 0.7, maxTokens = 1024): Promise<string> {
    if (!this.enabled) {
      this.logger.warn('AI 未配置（AI_API_KEY 为空），返回空回复')
      return ''
    }
    try {
      return await this.chat(messages, temperature, maxTokens)
    } catch (e) {
      this.logger.error(`AI 对话失败（已降级）: ${(e as Error).message}`)
      return ''
    }
  }

  /** 通用对话补全（OpenAI 兼容） */
  async chat(messages: ChatMessage[], temperature = 0.7, maxTokens = 1024): Promise<string> {
    try {
      const res = await axios.post(
        `${this.baseUrl}/chat/completions`,
        {
          model: this.model,
          messages,
          temperature,
          max_tokens: maxTokens,
          response_format: { type: 'text' }
        },
        { headers: { Authorization: `Bearer ${this.apiKey}` }, timeout: 60_000 }
      )
      return res.data?.choices?.[0]?.message?.content || ''
    } catch (e) {
      this.logger.error(`AI 调用失败: ${(e as Error).message}`)
      throw e
    }
  }

  /** ⚠️ 危机检测：命中关键词返回 true（服务层调用方必须处理） */
  detectCrisis(text: string): boolean {
    const lower = text.toLowerCase()
    return CRISIS_KEYWORDS.some((k) => lower.includes(k))
  }

  /** ⚠️ 获取固定危机响应（硬编码，不经过模型） */
  getCrisisResponse(): string {
    return CRISIS_RESPONSE
  }

  /**
   * AI 对话式测评（P1）：
   * 场景：AI 以人设引导提问，用户自然回答，AI 内部按量表维度打分。
   * 设计要点：
   *  - 人设「先共情、再建议」（参考壹心理范式）
   *  - 计分指令要求 AI 输出严格 JSON：{"scores": {...}, "finished": bool}
   *  - 单轮检测危机 → 立即返回固定热线话术
   */
  async assessDialogue(
    personaPrompt: string,
    history: ChatMessage[],
    userMessage: string
  ): Promise<AiAssessResult> {
    // 危机优先（安全红线：不经过模型）
    if (this.detectCrisis(userMessage)) {
      return { scores: {}, finished: false, reply: CRISIS_RESPONSE, riskFlag: 1 }
    }

    const messages: ChatMessage[] = [
      { role: 'system', content: personaPrompt },
      ...history,
      { role: 'user', content: userMessage }
    ]

    const raw = await this.safeChat(messages, 0.6, 800)

    // AI 未配置时：降级返回（不报错）
    if (!raw) {
      return {
        scores: {},
        finished: false,
        reply: '（AI 测评师暂未配置，请先在 .env 中设置 AI_API_KEY）',
        riskFlag: 0
      }
    }

    try {
      // 解析结构化 JSON（模型按要求输出）
      const parsed = JSON.parse(extractJson(raw))
      return {
        scores: parsed.scores || {},
        finished: !!parsed.finished,
        reply: parsed.reply || raw,
        riskFlag: 0
      }
    } catch {
      // 解析失败降级：把原始回复当普通对话
      return { scores: {}, finished: false, reply: raw, riskFlag: 0 }
    }
  }
}

/** 从模型输出中提取 JSON（容忍前后缀文本） */
function extractJson(text: string): string {
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (start >= 0 && end > start) return text.slice(start, end + 1)
  return text
}