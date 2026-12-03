import { Injectable, Logger, NotFoundException, BadRequestException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { RelationMatch } from './relation-match.entity'
import { AnswerRecord } from '../answer/answer-record.entity'
import { Quiz } from '../quiz/quiz.entity'
import { buildSynastry } from './synastry.builder'

/**
 * 双人匹配服务（P1 完整实现）
 *
 * 兼容度算法：
 * 1. MBTI 16型（mbti16）：类型配对表（type_pair_table）+ 维度互补分
 * 2. OCEAN 大五（big5）：五维差值归一化（agreement_rate）
 * 3. 心理年龄（psych_age）：相近度（差值越小越合拍）
 *
 * 输出三维：romance（恋爱）/ friendship（友情）/ workplace（职场）
 * 每个维度 0~100，综合分 = 加权平均
 */

/** MBTI 16型配对表（简化版：基于「字母互补」经典理论） */
const MBTI_PAIR: Record<string, { romance: number; friendship: number; workplace: number }> = {
  // 相同类型：理解但缺火花
  'INTJ-INTJ': { romance: 82, friendship: 95, workplace: 88 },
  'INTP-INTP': { romance: 80, friendship: 94, workplace: 86 },
  'ENTJ-ENTJ': { romance: 74, friendship: 90, workplace: 92 },
  'ENTP-ENTP': { romance: 76, friendship: 92, workplace: 84 },
  'INFJ-INFJ': { romance: 84, friendship: 96, workplace: 86 },
  'INFP-INFP': { romance: 86, friendship: 95, workplace: 82 },
  'ENFJ-ENFJ': { romance: 80, friendship: 94, workplace: 90 },
  'ENFP-ENFP': { romance: 82, friendship: 93, workplace: 84 },
  'ISTJ-ISTJ': { romance: 78, friendship: 92, workplace: 94 },
  'ISFJ-ISFJ': { romance: 84, friendship: 94, workplace: 90 },
  'ESTJ-ESTJ': { romance: 72, friendship: 88, workplace: 93 },
  'ESFJ-ESFJ': { romance: 80, friendship: 93, workplace: 88 },
  'ISTP-ISTP': { romance: 76, friendship: 91, workplace: 87 },
  'ISFP-ISFP': { romance: 82, friendship: 93, workplace: 82 },
  'ESTP-ESTP': { romance: 74, friendship: 90, workplace: 86 },
  'ESFP-ESFP': { romance: 79, friendship: 92, workplace: 83 },

  // 经典黄金配对（互补最强）
  'INTJ-ENFP': { romance: 92, friendship: 88, workplace: 90 },
  'ENFP-INTJ': { romance: 92, friendship: 88, workplace: 90 },
  'INTP-ENTJ': { romance: 90, friendship: 87, workplace: 92 },
  'ENTJ-INTP': { romance: 90, friendship: 87, workplace: 92 },
  'INFJ-ENTP': { romance: 91, friendship: 86, workplace: 89 },
  'ENTP-INFJ': { romance: 91, friendship: 86, workplace: 89 },
  'ISTJ-ESFP': { romance: 89, friendship: 85, workplace: 91 },
  'ESFP-ISTJ': { romance: 89, friendship: 85, workplace: 91 },
  'ISFJ-ESTP': { romance: 90, friendship: 86, workplace: 89 },
  'ESTP-ISFJ': { romance: 90, friendship: 86, workplace: 89 },
  'ISTP-ESFJ': { romance: 88, friendship: 85, workplace: 90 },
  'ESFJ-ISTP': { romance: 88, friendship: 85, workplace: 90 },
  'INTJ-ESFP': { romance: 86, friendship: 82, workplace: 84 },
  'ESFP-INTJ': { romance: 86, friendship: 82, workplace: 84 },
  'INFP-ENTJ': { romance: 88, friendship: 84, workplace: 87 },
  'ENTJ-INFP': { romance: 88, friendship: 84, workplace: 87 },

  // 同字母多（如 INFP-INFJ）：高共鸣
  'INFP-INFJ': { romance: 87, friendship: 96, workplace: 88 },
  'INFJ-INFP': { romance: 87, friendship: 96, workplace: 88 },
  'ENFP-ENFJ': { romance: 85, friendship: 95, workplace: 90 },
  'ENFJ-ENFP': { romance: 85, friendship: 95, workplace: 90 },
  'ISTJ-ISFJ': { romance: 83, friendship: 94, workplace: 92 },
  'ISFJ-ISTJ': { romance: 83, friendship: 94, workplace: 92 },
  'ESTJ-ESFJ': { romance: 81, friendship: 92, workplace: 93 },
  'ESFJ-ESTJ': { romance: 81, friendship: 92, workplace: 93 },
  'ISTP-ISFP': { romance: 82, friendship: 93, workplace: 86 },
  'ISFP-ISTP': { romance: 82, friendship: 93, workplace: 86 },
  'ESTP-ESFP': { romance: 80, friendship: 91, workplace: 87 },
  'ESFP-ESTP': { romance: 80, friendship: 91, workplace: 87 },

  // 默认（无配对表时）
  'DEFAULT': { romance: 78, friendship: 88, workplace: 85 }
}

@Injectable()
export class RelationService {
  private readonly logger = new Logger(RelationService.name)

  constructor(
    @InjectRepository(RelationMatch) private matchRepo: Repository<RelationMatch>,
    @InjectRepository(AnswerRecord) private recordRepo: Repository<AnswerRecord>,
    @InjectRepository(Quiz) private quizRepo: Repository<Quiz>
  ) {}

  /**
   * 通过分享 token 建立匹配
   * @param shareToken 邀请方的分享 token
   * @param myRecordId 我方答题记录
   */
  async match(shareToken: string, myRecordId: number, myUserId: number) {
    // 1. 找到邀请方的记录（通过 shareToken）
    const inviterRecord = await this.recordRepo.findOne({ where: { shareToken } })
    if (!inviterRecord) throw new NotFoundException('邀请链接无效或已过期')

    // 2. 我方记录
    const myRecord = await this.recordRepo.findOne({ where: { id: myRecordId, userId: myUserId } })
    if (!myRecord) throw new NotFoundException('我的记录不存在')

    // 3. 同一量表才能匹配
    if (inviterRecord.quizId !== myRecord.quizId) {
      throw new BadRequestException('双方需要完成同一个测试才能匹配')
    }

    const quiz = await this.quizRepo.findOne({ where: { id: inviterRecord.quizId } })
    if (!quiz) throw new NotFoundException('测试不存在')

    // 4. 计算兼容度
    const { compatScore, detail } = this.calcCompat(quiz, inviterRecord, myRecord)

    // 4.1 生成合盘叙事块（把分数翻译成可读的关系报告）
    ;(detail as any).blocks = buildSynastry({
      model: detail.model,
      quizCode: quiz.code,
      compatScore,
      romance: detail.romance,
      friendship: detail.friendship,
      workplace: detail.workplace,
      radarA: (detail as any).radarA,
      radarB: (detail as any).radarB,
      typeA: (detail as any).typeA,
      typeB: (detail as any).typeB
    })

    // 5. 保存匹配记录（先查是否已存在同一对）
    let match = await this.matchRepo.findOne({
      where: { quizId: quiz.id, recordAId: inviterRecord.id, recordBId: myRecord.id }
    })
    if (!match) {
      match = this.matchRepo.create({
        quizId: quiz.id,
        recordAId: inviterRecord.id,
        recordBId: myRecord.id,
        userAId: inviterRecord.userId,
        userBId: myUserId,
        compatScore,
        detail,
        status: 1
      })
    } else {
      match.compatScore = compatScore
      match.detail = detail
      match.status = 1
    }
    await this.matchRepo.save(match)

    this.logger.log(`匹配完成: ${inviterRecord.userId} × ${myUserId} = ${compatScore}分`)
    return { id: match.id, quizId: quiz.id, compatScore, detail, status: 1 }
  }

  /** 计算兼容度（根据量表类型走不同算法） */
  private calcCompat(quiz: Quiz, a: AnswerRecord, b: AnswerRecord) {
    const model = quiz.compatConfig?.model || 'auto'

    if (quiz.code === 'mbti16' || model === 'mbti_matrix') {
      return this.calcMbti(a, b)
    }
    if (quiz.code === 'big5' || model === 'ocean') {
      return this.calcOcean(a, b)
    }
    if (quiz.code === 'psych_age' || model === 'type_pair_table') {
      return this.calcAgeCompat(a, b)
    }
    // 默认：维度接近度 + 类型兼容
    return this.calcDefault(a, b)
  }

  /** MBTI 配对表算法 */
  private calcMbti(a: AnswerRecord, b: AnswerRecord) {
    const typeA: string = a.typeResult?.type || 'INTJ'
    const typeB: string = b.typeResult?.type || 'INTJ'

    const pairKey = `${typeA}-${typeB}`
    const pair = MBTI_PAIR[pairKey] || MBTI_PAIR['DEFAULT']

    const compatScore = Math.round((pair.romance + pair.friendship + pair.workplace) / 3)

    return {
      compatScore,
      detail: {
        model: 'mbti_matrix',
        romance: pair.romance,
        friendship: pair.friendship,
        workplace: pair.workplace,
        typeA,
        typeB,
        // 雷达对比（各维 pct）
        radarA: this.pickDims(a.dimensionScores, ['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P']),
        radarB: this.pickDims(b.dimensionScores, ['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P']),
        message: `一个${typeA}和一个${typeB}的相遇，注定不平凡！`
      }
    }
  }

  /** OCEAN 大五算法：五维差值归一化 */
  private calcOcean(a: AnswerRecord, b: AnswerRecord) {
    const dims = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism']
    const sa = this.pickDims(a.dimensionScores, dims)
    const sb = this.pickDims(b.dimensionScores, dims)

    // 各维相似度（100 - 差值绝对值）
    const sims = dims.map((d) => Math.max(0, 100 - Math.abs((sa[d] || 50) - (sb[d] || 50))))

    // 加权：宜人性和开放性对关系质量影响更大
    const weights = [1.2, 1.0, 1.0, 1.3, 0.8] // openness, c, e, a, n
    let weightedSum = 0
    let weightTotal = 0
    sims.forEach((s, i) => {
      weightedSum += s * weights[i]
      weightTotal += weights[i]
    })
    const compatScore = Math.round(weightedSum / weightTotal)

    // 三维度重算（用不同权重组合，模拟恋爱/友情/职场）
    const romance = Math.round(sims[3] * 0.4 + sims[4] * 0.2 + sims[2] * 0.2 + (100 - sims[0]) * 0.2)
    const friendship = Math.round(sims[3] * 0.3 + sims[1] * 0.3 + sims[2] * 0.2 + sims[0] * 0.2)
    const workplace = Math.round(sims[1] * 0.4 + sims[3] * 0.3 + sims[4] * 0.2 + sims[0] * 0.1)

    return {
      compatScore,
      detail: {
        model: 'ocean',
        romance: Math.max(0, Math.min(100, romance)),
        friendship: Math.max(0, Math.min(100, friendship)),
        workplace: Math.max(0, Math.min(100, workplace)),
        radarA: sa,
        radarB: sb,
        message: '你们的性格互补又契合，是「灵魂伴侣」级别的组合！'
      }
    }
  }

  /** 心理年龄：越接近越合拍 */
  private calcAgeCompat(a: AnswerRecord, b: AnswerRecord) {
    const ageA = a.dimensionScores?.['psych_age']?.raw || 24
    const ageB = b.dimensionScores?.['psych_age']?.raw || 24
    const diff = Math.abs(ageA - ageB)
    // diff 0~48 → 100~52
    const compatScore = Math.round(100 - (diff / 48) * 48)

    return {
      compatScore,
      detail: {
        model: 'age_compat',
        romance: Math.max(60, compatScore - 5),
        friendship: Math.max(70, compatScore),
        workplace: Math.max(65, compatScore - 2),
        ageA,
        ageB,
        radarA: this.pickDims(a.dimensionScores, ['psych_age']),
        radarB: this.pickDims(b.dimensionScores, ['psych_age']),
        message: `心理年龄 ${ageA} 岁与 ${ageB} 岁的碰撞，相似又互补！`
      }
    }
  }

  /** 默认算法：维度接近度 */
  private calcDefault(a: AnswerRecord, b: AnswerRecord) {
    const keys = new Set([...Object.keys(a.dimensionScores || {}), ...Object.keys(b.dimensionScores || {})])
    let sum = 0
    let n = 0
    for (const k of keys) {
      const pa = a.dimensionScores?.[k]?.pct ?? 50
      const pb = b.dimensionScores?.[k]?.pct ?? 50
      sum += Math.max(0, 100 - Math.abs(pa - pb))
      n++
    }
    const compatScore = n ? Math.round(sum / n) : 80
    return {
      compatScore,
      detail: {
        model: 'default',
        romance: Math.max(60, compatScore - 5),
        friendship: Math.max(70, compatScore),
        workplace: Math.max(65, compatScore - 2),
        radarA: a.dimensionScores || {},
        radarB: b.dimensionScores || {},
        message: '你们的默契度还不错，继续加油！'
      }
    }
  }

  /** 从维度得分中挑出指定维度的 pct */
  private pickDims(scores: Record<string, { raw: number; pct: number }> | null, dims: string[]) {
    const result: Record<string, number> = {}
    for (const d of dims) {
      result[d] = scores?.[d]?.pct ?? 50
    }
    return result
  }
}