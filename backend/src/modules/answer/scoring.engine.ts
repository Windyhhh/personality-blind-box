/**
 * 计分引擎（Scoring Engine）—— 策略注册制
 *
 * 核心思想：一个测试的计分逻辑 = 一个策略。
 * 内置策略：
 *  - sum_dimension  维度求和（大五/16型/九型/霍兰德）
 *  - percentile     百分位归一（大五标准化，参考 IPIP 常模）
 *  - type_match     类型匹配（灵魂动物/色彩/心理年龄/学院：映射表）
 *  - likert_total   李克特总分（情感/职业量级判断）
 *  - agreement_rate 默契度（双人，同一套题一致率）
 *  - ai_assisted    AI 辅助计分（P1）
 *
 * 新增计分逻辑 = 实现一个 Strategy 并注册，不改核心代码。
 */

import { Injectable, Logger } from '@nestjs/common'
import { Question } from '../question/question.entity'
import { Option } from '../question/option.entity'

/** 单个题目 + 选项的完整信息 */
export interface QuestionWithOptions {
  question: Question
  options: Option[]
}

/** 作答输入：{ qId: { optionIds?: number[], text?: string, value?: string } } */
export type AnswerInput = Record<string, { optionIds?: number[]; text?: string; value?: string }>

/** 策略输出 */
export interface ScoringResult {
  /** 维度得分（原始分 + 0~100 归一化） */
  dimensionScores: Record<string, { raw: number; pct: number }>
  /** 类型结果（如 ENFP / 狐狸 / 心理年龄 26） */
  typeResult?: Record<string, any>
  /** ⚠️ 高危标记 */
  riskFlag: number
}

/** 计分策略接口 */
export interface ScoringStrategy {
  readonly name: string
  score(
    answers: AnswerInput,
    questions: QuestionWithOptions[],
    options?: Record<string, any>
  ): ScoringResult
}

/* ============ 各策略实现 ============ */

/** 1. 维度求和（最通用）：选项 scores 累加到对应维度 */
export class SumDimensionStrategy implements ScoringStrategy {
  readonly name = 'sum_dimension'

  score(answers: AnswerInput, qws: QuestionWithOptions[]): ScoringResult {
    const dimRaw: Record<string, number> = {}
    let riskFlag = 0

    for (const { question, options } of qws) {
      const answer = answers[String(question.id)]
      if (!answer?.optionIds) continue

      const optMap = new Map(options.map((o) => [o.id, o]))
      for (const optId of answer.optionIds) {
        const opt = optMap.get(Number(optId))
        if (!opt?.scores) continue
        for (const [dim, val] of Object.entries(opt.scores)) {
          dimRaw[dim] = (dimRaw[dim] || 0) + val
        }
      }
      // 敏感题命中 → 高危标记（具体阈值由量表配置，P0 简单判定）
      if (question.isSensitive) riskFlag = Math.max(riskFlag, 1)
    }

    // 二级维度（facet）派生：code 形如「父.子」时，把分数累加到父 domain。
    // 保证 domain.raw === Σ facet.raw；对无 `.` 的普通量表不触发，行为不变。
    for (const [dim, val] of Object.entries({ ...dimRaw })) {
      const dot = dim.indexOf('.')
      if (dot > 0) {
        const parent = dim.slice(0, dot)
        dimRaw[parent] = (dimRaw[parent] || 0) + val
      }
    }

    // 归一化 0~100（基于维度配置的 min/max，由调用方补充；此处返回原始分）
    const dimensionScores: Record<string, { raw: number; pct: number }> = {}
    for (const [dim, raw] of Object.entries(dimRaw)) {
      dimensionScores[dim] = { raw, pct: raw } // pct 由上层归一化
    }

    return { dimensionScores, riskFlag }
  }
}

/** 2. 百分位归一（大五等）：需要常模，pct = (raw - min) / (max - min) * 100 */
export class PercentileStrategy implements ScoringStrategy {
  readonly name = 'percentile'

  constructor(private getRange?: (dim: string) => { min: number; max: number }) {}

  score(answers: AnswerInput, qws: QuestionWithOptions[]): ScoringResult {
    const base = new SumDimensionStrategy().score(answers, qws)
    const dimensionScores: Record<string, { raw: number; pct: number }> = {}
    for (const [dim, { raw }] of Object.entries(base.dimensionScores)) {
      const range = this.getRange?.(dim) || { min: 0, max: 100 }
      const pct = Math.round(((raw - range.min) / (range.max - range.min)) * 100)
      dimensionScores[dim] = { raw, pct: Math.min(100, Math.max(0, pct)) }
    }
    return { ...base, dimensionScores }
  }
}

/** 3. 类型匹配：把得分映射到类型（映射表由配置传入） */
export class TypeMatchStrategy implements ScoringStrategy {
  readonly name = 'type_match'

  constructor(private mapping: (scores: Record<string, number>) => Record<string, any>) {}

  score(answers: AnswerInput, qws: QuestionWithOptions[]): ScoringResult {
    const base = new SumDimensionStrategy().score(answers, qws)
    const rawScores: Record<string, number> = {}
    for (const [dim, { raw }] of Object.entries(base.dimensionScores)) {
      rawScores[dim] = raw
    }
    return { ...base, typeResult: this.mapping(rawScores) }
  }
}

/** 4. 李克特总分（量级判断） */
export class LikertTotalStrategy implements ScoringStrategy {
  readonly name = 'likert_total'
  score(answers: AnswerInput, qws: QuestionWithOptions[]): ScoringResult {
    return new SumDimensionStrategy().score(answers, qws)
  }
}

/* ============ 引擎（注册表） ============ */

@Injectable()
export class ScoringEngine {
  private readonly logger = new Logger(ScoringEngine.name)
  private strategies = new Map<string, ScoringStrategy>()

  constructor() {
    // 内置注册
    this.register(new SumDimensionStrategy())
    this.register(new PercentileStrategy())
    this.register(new LikertTotalStrategy())
    // type_match 需要映射函数，由上层按量表注册
  }

  register(strategy: ScoringStrategy) {
    this.strategies.set(strategy.name, strategy)
  }

  /** 按策略名执行计分；未知策略降级为 sum_dimension（保证向后兼容） */
  execute(
    strategyName: string,
    answers: AnswerInput,
    qws: QuestionWithOptions[],
    extra?: Record<string, any>
  ): ScoringResult {
    const strategy = this.strategies.get(strategyName) || this.strategies.get('sum_dimension')!
    this.logger.debug(`计分策略: ${strategy.name}`)
    return strategy.score(answers, qws, extra)
  }
}