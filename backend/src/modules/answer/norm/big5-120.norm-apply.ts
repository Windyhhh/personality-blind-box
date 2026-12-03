/**
 * big5_120 常模落地：把 sum_dimension 得到的 domain/facet 原始分，
 * 结合性别年龄常模转换为人群百分位 + T 分 + 等级。
 *
 * 仅服务于 big5_120；其余量表不经过此模块。
 */
import {
  pickNorm,
  normScore,
  DOMAIN_ORDER,
  MIN_AGE,
  MAX_AGE,
  ScoreLevel
} from './ipip-neo.norm'
import { DOMAIN_CODE, FACET_NAMES } from './ipip-neo.layout'

export type Sex = 'M' | 'F' | 'N'
export interface Demographics {
  sex: Sex
  age: number
}

/** answers 快照里的人口学保留键（零迁移，随答案一起持久化，报告可重算） */
export const DEMO_KEY = '__demo'

/** 归一化性别：接受 'M'/'F'/'N' 或数字 gender(1 男 2 女 0 未知) 或中文 */
function normalizeSex(raw: any): Sex {
  const s = String(raw ?? '').trim().toUpperCase()
  if (s === 'M' || s === '1' || s === '男' || s === 'MALE') return 'M'
  if (s === 'F' || s === '2' || s === '女' || s === 'FEMALE') return 'F'
  return 'N'
}

/** 从 answers 快照提取人口学信息；缺失或年龄非法返回 null */
export function extractDemographics(answers: Record<string, any> | null | undefined): Demographics | null {
  const demo = answers?.[DEMO_KEY]
  if (!demo || typeof demo !== 'object') return null
  const age = Number(demo.age)
  if (!Number.isFinite(age) || age < MIN_AGE || age > MAX_AGE) return null
  return { sex: normalizeSex(demo.sex), age: Math.floor(age) }
}

export interface NormedEntry {
  raw: number
  t: number
  pct: number
  level: ScoreLevel
}
export interface Big5120NormResult {
  /** 覆盖后的维度分：pct 为人群百分位（domain + facet） */
  scores: Record<string, { raw: number; pct: number }>
  /** 写入 typeResult 的常模元信息 + 细分明细 */
  meta: {
    source: 'ipip-neo-120'
    tableId: number
    category: string
    label: string
    sex: Sex
    age: number
    domains: Record<string, NormedEntry>
    facets: Record<string, NormedEntry & { parent: string }>
  }
}

/**
 * 用常模把原始分转百分位。
 * @param dimensionScores sum_dimension 产出的 { code: { raw, pct } }（含 domain 与 facet）
 */
export function computeBig5120Norm(
  dimensionScores: Record<string, { raw: number; pct: number }>,
  demo: Demographics
): Big5120NormResult {
  const table = pickNorm(demo.sex, demo.age)
  const scores: Record<string, { raw: number; pct: number }> = { ...dimensionScores }
  const domains: Record<string, NormedEntry> = {}
  const facets: Record<string, NormedEntry & { parent: string }> = {}

  for (const dom of DOMAIN_ORDER) {
    const domCode = DOMAIN_CODE[dom]
    const domRaw = dimensionScores[domCode]?.raw ?? 0
    const d = normScore(domRaw, table.domains[dom])
    domains[domCode] = { raw: domRaw, t: d.t, pct: d.pct, level: d.level }
    scores[domCode] = { raw: domRaw, pct: d.pct }

    FACET_NAMES[dom].forEach((f, idx) => {
      const code = `${domCode}.${f.key}`
      const raw = dimensionScores[code]?.raw ?? 0
      const r = normScore(raw, table.facets[dom][idx])
      facets[code] = { raw, t: r.t, pct: r.pct, level: r.level, parent: domCode }
      scores[code] = { raw, pct: r.pct }
    })
  }

  return {
    scores,
    meta: {
      source: 'ipip-neo-120',
      tableId: table.id,
      category: table.category,
      label: table.label,
      sex: demo.sex,
      age: demo.age,
      domains,
      facets
    }
  }
}
