/**
 * IPIP-NEO-120 量表结构：题号 → domain / facet 的映射，以及反向计分题清单。
 *
 * 题序是严格轮转的（已逐条对照原始题面验证）：
 *   slot      = ((k - 1) % 30) + 1          共 30 个 facet 槽，每槽 4 题
 *   domain    = DOMAIN_ORDER[(slot - 1) % 5]  顺序 N,E,O,A,C
 *   facetIdx  = ((slot - 1) / 5 | 0) + 1      1..6
 *   同一 facet 的题号 = { slot, slot+30, slot+60, slot+90 }
 *
 * 验证样例：k=1 → N1 焦虑 "Worry about things."；k=4 → A1 信任 "Trust others."；
 *          k=120 → C6 审慎 "Act without thinking."（反向计分）
 *
 * 反向计分清单取自参考实现 ipipneo/reverse.py（MIT），共 55 题。
 */
import { Dom, DOMAIN_ORDER, FACETS_PER_DOMAIN } from './ipip-neo.norm'

export const TOTAL_ITEMS = 120
export const ITEMS_PER_FACET = 4
export const TOTAL_SLOTS = DOMAIN_ORDER.length * FACETS_PER_DOMAIN

/** domain 字母 → 本项目使用的维度编码 */
export const DOMAIN_CODE: Record<Dom, string> = {
  N: 'neuroticism',
  E: 'extraversion',
  O: 'openness',
  A: 'agreeableness',
  C: 'conscientiousness'
}

/** 30 个 facet 的英文名与中文名，按 domain + facetIdx 组织 */
export const FACET_NAMES: Record<Dom, Array<{ key: string; zh: string; en: string }>> = {
  N: [
    { key: 'anxiety', zh: '焦虑', en: 'Anxiety' },
    { key: 'anger', zh: '愤怒', en: 'Anger' },
    { key: 'depression', zh: '抑郁', en: 'Depression' },
    { key: 'self_consciousness', zh: '自我意识', en: 'Self-Consciousness' },
    { key: 'immoderation', zh: '放纵', en: 'Immoderation' },
    { key: 'vulnerability', zh: '脆弱', en: 'Vulnerability' }
  ],
  E: [
    { key: 'friendliness', zh: '热情', en: 'Friendliness' },
    { key: 'gregariousness', zh: '乐群', en: 'Gregariousness' },
    { key: 'assertiveness', zh: '果断', en: 'Assertiveness' },
    { key: 'activity_level', zh: '活跃', en: 'Activity Level' },
    { key: 'excitement_seeking', zh: '寻求刺激', en: 'Excitement-Seeking' },
    { key: 'cheerfulness', zh: '快乐倾向', en: 'Cheerfulness' }
  ],
  O: [
    { key: 'imagination', zh: '想象', en: 'Imagination' },
    { key: 'artistic_interests', zh: '审美', en: 'Artistic Interests' },
    { key: 'emotionality', zh: '情感丰富', en: 'Emotionality' },
    { key: 'adventurousness', zh: '冒险', en: 'Adventurousness' },
    { key: 'intellect', zh: '求知', en: 'Intellect' },
    { key: 'liberalism', zh: '自由主义', en: 'Liberalism' }
  ],
  A: [
    { key: 'trust', zh: '信任', en: 'Trust' },
    { key: 'morality', zh: '坦诚', en: 'Morality' },
    { key: 'altruism', zh: '利他', en: 'Altruism' },
    { key: 'cooperation', zh: '顺从', en: 'Cooperation' },
    { key: 'modesty', zh: '谦逊', en: 'Modesty' },
    { key: 'sympathy', zh: '共情', en: 'Sympathy' }
  ],
  C: [
    { key: 'self_efficacy', zh: '胜任感', en: 'Self-Efficacy' },
    { key: 'orderliness', zh: '条理', en: 'Orderliness' },
    { key: 'dutifulness', zh: '尽职', en: 'Dutifulness' },
    { key: 'achievement_striving', zh: '成就追求', en: 'Achievement-Striving' },
    { key: 'self_discipline', zh: '自律', en: 'Self-Discipline' },
    { key: 'cautiousness', zh: '审慎', en: 'Cautiousness' }
  ]
}

/** 反向计分题号（reverse.py IPIP_NEO_ITEMS_REVERSED_120，55 题） */
// prettier-ignore
export const REVERSED_120: readonly number[] = [
  9, 19, 24, 30, 39, 40, 48, 49, 51, 53,
  54, 60, 62, 67, 68, 69, 70, 73, 74, 75,
  78, 79, 80, 81, 83, 84, 85, 88, 89, 90,
  92, 94, 96, 97, 98, 99, 100, 101, 102, 103,
  104, 105, 106, 107, 108, 109, 110, 111, 113, 114,
  115, 116, 118, 119, 120
] as const
const REVERSED_SET = new Set(REVERSED_120)

/** 题号（1..120）→ facet 槽位（1..30） */
export function slotOf(item: number): number {
  return ((item - 1) % TOTAL_SLOTS) + 1
}
/** 题号 → domain 字母 */
export function domainOf(item: number): Dom {
  return DOMAIN_ORDER[(slotOf(item) - 1) % DOMAIN_ORDER.length]
}
/** 题号 → domain 下的 facet 序号（1..6） */
export function facetIndexOf(item: number): number {
  return Math.floor((slotOf(item) - 1) / DOMAIN_ORDER.length) + 1
}
/** 题号 → 维度全码，如 neuroticism.anxiety */
export function facetCodeOf(item: number): string {
  const dom = domainOf(item)
  return `${DOMAIN_CODE[dom]}.${FACET_NAMES[dom][facetIndexOf(item) - 1].key}`
}
/** 该题是否反向计分 */
export function isReversed(item: number): boolean {
  return REVERSED_SET.has(item)
}
