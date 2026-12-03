/**
 * 类型映射（纯函数，无 DB / 无 this）：把维度分映射为类型结果。
 * 由 answer.service.submit() 按注册表 mapping 策略调用。
 */
import { MBTI16_TYPES } from '../../../seed/quiz-mbti16'
import { PSYCH_AGE_MAPPING } from '../../../seed/quiz-psych-age'
import { BRAIN_AGE_MAPPING } from '../../../seed/quiz-brain-age'

type Scores = Record<string, { raw: number; pct: number }>

/** 16型人格映射：E/I, S/N, T/F, J/P 各维取高分 */
export function mapMbti16(scores: Scores) {
  const get = (a: string, b: string) => {
    const sa = scores[a]?.raw || 0
    const sb = scores[b]?.raw || 0
    return sa >= sb ? a : b
  }
  const type = `${get('E', 'I')}${get('S', 'N')}${get('T', 'F')}${get('J', 'P')}`
  const info = MBTI16_TYPES[type] || { label: type, desc: '独特的人格' }
  return { type, label: info.label, desc: info.desc }
}

/** 心理年龄映射：psych_age 原始分 → 区间 */
export function mapPsychAge(scores: Scores) {
  const raw = scores['psych_age']?.raw || 0
  const mapping = PSYCH_AGE_MAPPING.find((m) => raw >= m.min && raw <= m.max) || PSYCH_AGE_MAPPING[0]
  return { type: 'psych_age', label: mapping.label, desc: mapping.desc, raw }
}

/** 通用类型映射：取最高分维度 → 类型字典（灵魂动物/恋爱观/霍兰德/社交能量通用） */
export function mapGenericType(scores: Scores, types: Record<string, { label: string; desc: string }>) {
  // 取原始分最高（而非 pct，避免某维度满分为 0 的情况）
  const entries = Object.entries(scores).sort((a, b) => b[1].raw - a[1].raw)
  const top = entries[0]
  if (!top) return { type: 'generic', label: '探索者', desc: '你有着独特的个性！' }
  const [dim, { raw }] = top
  const info = types[dim] || { label: dim, desc: '你有着独特的个性！' }
  return { type: dim, label: info.label, desc: info.desc, raw }
}

/** 指数型映射：单指数维度 pct → 分档（大字百分比 + 金句 + 调侃解读） */
export function mapIndex(
  scores: Scores,
  bands?: Array<{ min: number; max: number; key: string; label: string; catch: string; desc: string }>,
  indexName = '指数'
) {
  const first = Object.values(scores)[0]
  const pct = Math.round(first?.pct ?? 0)
  const list = bands || []
  const band = list.find((b) => pct >= b.min && pct <= b.max) || list[list.length - 1]
  return {
    type: band?.key || 'index',
    label: `${indexName} ${pct}%`,
    desc: band?.desc || '',
    index: pct,
    indexName,
    bandLabel: band?.label || '',
    catch: band?.catch || ''
  }
}
/** 大脑年龄映射：brain_age 原始分 → 区间 */
export function mapBrainAge(scores: Scores) {
  const raw = scores['brain_age']?.raw || 0
  const mapping = BRAIN_AGE_MAPPING.find((m) => raw >= m.min && raw <= m.max) || BRAIN_AGE_MAPPING[0]
  return { type: 'brain_age', label: mapping.label, desc: mapping.desc, raw }
}

/** 临床量表：总分 → 严重度档位（cutoff 命中） */
export function mapClinical(scores: Scores, levels?: any[]) {
  const total = Object.values(scores).reduce((s, v) => s + (v?.raw || 0), 0)
  const list = levels || []
  const lv = list.find((l) => total >= l.min && total <= l.max) || list[list.length - 1]
  if (!lv) return { type: 'clinical', label: '评估结果', desc: '', raw: total }
  return { type: lv.key, label: lv.label, desc: lv.desc, raw: total, severity: lv.severity, advice: lv.advice }
}

/**
 * 依恋类型：焦虑 × 回避 二维象限（Bartholomew 四类模型 / ECR-S 结构）
 * 低焦虑+低回避=安全；高焦虑+低回避=焦虑；低焦虑+高回避=回避；高焦虑+高回避=恐惧
 * 判定用 pct 的中点 50（pct 已按维度可达范围归一），恰好等于中点归「低」侧。
 */
const ATTACH_MID = 50
export function mapAttachment(scores: Scores, types?: Record<string, { label: string; desc: string }>) {
  const anx = scores['anxiety']?.pct ?? ATTACH_MID
  const avo = scores['avoidance']?.pct ?? ATTACH_MID
  const highAnx = anx > ATTACH_MID
  const highAvo = avo > ATTACH_MID
  const key = highAnx ? (highAvo ? 'fearful' : 'anxious') : highAvo ? 'avoidant' : 'secure'
  const info = types?.[key] || { label: key, desc: '' }
  return { type: key, label: info.label, desc: info.desc, anxiety: anx, avoidance: avo }
}

/** 组合结局型映射：先判隐藏/稀有结局，否则取主导 tag 常规结局 */
export function mapCombo(
  scores: Scores,
  types?: Record<string, { label: string; desc: string }>,
  hidden?: Array<{
    key: string
    label: string
    desc: string
    rarity: number
    catch?: string
    rule: { type: 'minCount'; tag: string; count: number } | { type: 'spread'; min: number; ceil: number }
  }>
) {
  const t = types || {}
  const hid = hidden || []
  const endingsTotal = Object.keys(t).length + hid.length
  const entries = Object.entries(scores).sort((a, b) => b[1].raw - a[1].raw)
  const maxRaw = entries[0]?.[1].raw ?? 0
  const tagsWithCount = entries.filter((e) => (e[1].raw || 0) >= 1).length
  // 隐藏结局优先（按声明顺序）
  for (const h of hid) {
    const hit =
      h.rule.type === 'minCount'
        ? (scores[h.rule.tag]?.raw || 0) >= h.rule.count
        : tagsWithCount >= h.rule.min && maxRaw <= h.rule.ceil
    if (hit) {
      return { type: h.key, label: h.label, desc: h.desc, hidden: true, rarity: h.rarity, catch: h.catch || '', endingsTotal }
    }
  }
  // 常规结局：主导 tag
  const top = entries[0]
  if (!top) return { type: 'combo', label: '江湖过客', desc: '你的身份还在江湖中流转……', hidden: false, endingsTotal }
  const info = t[top[0]] || { label: top[0], desc: '' }
  return { type: top[0], label: info.label, desc: info.desc, hidden: false, endingsTotal }
}

/**
 * 画像匹配型映射：把用户多维画像（pct 归一到 0~1）与各抽象人格「原型向量」做加权点积，
 * 取得分最高者为结果标签。并列时按 prototypes 声明顺序取先者。
 */
export function mapProfile(
  scores: Scores,
  types?: Record<string, { label: string; desc: string }>,
  prototypes?: Array<{ key: string; weights: Record<string, number> }>
) {
  const t = types || {}
  const protos = prototypes || []
  const v: Record<string, number> = {}
  for (const [dim, sc] of Object.entries(scores)) v[dim] = (sc?.pct ?? 0) / 100
  if (!protos.length) return { type: 'profile', label: '抽象人', desc: '你是个难以被定义的抽象存在～', matchKey: 'profile' }
  let best = protos[0]
  let bestScore = -Infinity
  for (const p of protos) {
    let s = 0
    for (const [dim, w] of Object.entries(p.weights)) s += w * (v[dim] ?? 0)
    if (s > bestScore) {
      bestScore = s
      best = p
    }
  }
  const info = t[best.key] || { label: best.key, desc: '你是个难以被定义的抽象存在～' }
  return { type: best.key, label: info.label, desc: info.desc, matchKey: best.key }
}
