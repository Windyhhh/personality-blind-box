/**
 * IPIP-NEO-120 常模引擎：原始分 → T 分 → 人群百分位。
 *
 * 算法与参考实现（NeuroQuestAi/five-factor-e，MIT）等价，公式来源：
 *   - T 分：       norm.py  calc()      / facet.py distrib()
 *   - 百分位：     norm.py  percent()   三次多项式近似
 *   - 夹取：       norm.py  normalize() NormScale MIN=32 / MAX=73
 *   - facet 等级： model.py FacetLevel  LOW=45 / HIGH=55（作用于 T 分）
 *
 * 常模数值本身在 ipip-neo.norm.data.ts（脚本导出，ops/verify-norms.mjs 校验）。
 *
 * ⚠️ 常模建立在英文作答样本上；中文题面为本项目翻译，跨语言等值性未经正式验证，
 *    产出的百分位必须在报告中标注参照源与该限制，不可表述为绝对人群排名。
 */
import { RAW_NORMS_120, RawNormTable } from './ipip-neo.norm.data'

export type Dom = 'N' | 'E' | 'O' | 'A' | 'C'
/** NS 数组内 domain 的固定顺序 */
export const DOMAIN_ORDER: readonly Dom[] = ['N', 'E', 'O', 'A', 'C'] as const
/** 每个 domain 下的 facet 数量 */
export const FACETS_PER_DOMAIN = 6

/** 产品侧允许的年龄范围（单一事实来源，服务层与常模层共用） */
export const MIN_AGE = 16
export const MAX_AGE = 99

/** T 分阈值：低于/高于则百分位直接取 1 / 99（norm.py NormScale） */
const T_CLAMP_MIN = 32
const T_CLAMP_MAX = 73
/** 等级阈值，作用于百分位（model.py FacetLevel，经 big_five_level 覆盖后的最终口径） */
const LEVEL_LOW = 45
const LEVEL_HIGH = 55
/** 百分位三次多项式常数（model.py NormCubic） */
const C1 = 210.335958661391
const C2 = 16.7379362643389
const C3 = 0.405936512733332
const C4 = 0.00270624341822222

export interface NormEntry {
  mean: number
  sd: number
}
export interface NormTable {
  id: number
  label: string
  category: string
  domains: Record<Dom, NormEntry>
  /** 长度 6，下标 0 对应 facet1 */
  facets: Record<Dom, NormEntry[]>
}

/**
 * 按 NS 索引布局把扁平数组解成结构化常模表。
 * domain i（0 基，N,E,O,A,C）：均值 ns[1+i]，标准差 ns[6+i]
 * domain i 的 facet：均值 ns[11+i*12 .. +5]，标准差 ns[17+i*12 .. +5]
 */
function buildTable(raw: Pick<RawNormTable, 'id' | 'label' | 'category' | 'ns'>): NormTable {
  const ns = raw.ns
  const domains = {} as Record<Dom, NormEntry>
  const facets = {} as Record<Dom, NormEntry[]>
  DOMAIN_ORDER.forEach((dom, i) => {
    domains[dom] = { mean: ns[1 + i], sd: ns[6 + i] }
    const meanBase = 11 + i * 12
    const sdBase = 17 + i * 12
    facets[dom] = Array.from({ length: FACETS_PER_DOMAIN }, (_, f) => ({
      mean: ns[meanBase + f],
      sd: ns[sdBase + f]
    }))
  })
  return { id: raw.id, label: raw.label, category: raw.category, domains, facets }
}

const TABLES: NormTable[] = RAW_NORMS_120.map(buildTable)
const BY_SEX: Record<'M' | 'F', RawNormTable[]> = {
  M: RAW_NORMS_120.filter((t) => t.sex === 'M').sort((a, b) => a.minAge - b.minAge),
  F: RAW_NORMS_120.filter((t) => t.sex === 'F').sort((a, b) => a.minAge - b.minAge)
}

export class NormAgeOutOfRangeError extends Error {
  constructor(age: number) {
    super(`年龄 ${age} 超出常模适用范围（${MIN_AGE}~${MAX_AGE}）`)
    this.name = 'NormAgeOutOfRangeError'
  }
}

/** 取某性别在该年龄所属的档位（最大的 minAge <= age） */
function rawFor(sex: 'M' | 'F', age: number): RawNormTable {
  const list = BY_SEX[sex]
  let hit = list[0]
  for (const t of list) if (age >= t.minAge) hit = t
  return hit
}

/**
 * 按性别与年龄选常模表。
 * sex 非 M/F（不便透露）时取男女两表逐项算术平均，对齐参考实现的 neutral 规则。
 */
export function pickNorm(sex: 'M' | 'F' | 'N', age: number): NormTable {
  if (!Number.isFinite(age) || age < MIN_AGE || age > MAX_AGE) throw new NormAgeOutOfRangeError(age)
  if (sex === 'M' || sex === 'F') {
    const raw = rawFor(sex, age)
    return TABLES.find((t) => t.id === raw.id)!
  }
  const m = rawFor('M', age)
  const f = rawFor('F', age)
  const ns = m.ns.map((v, i) => Math.round(((v + f.ns[i]) / 2) * 100) / 100)
  return buildTable({ id: 0, label: '合并常模 · 男女平均', category: 'neutral (combined male & female norms)', ns })
}

/** 原始分 → T 分（均值 50、标准差 10）；sd 异常时回退 50 避免 NaN 扩散 */
export function tScore(raw: number, entry: NormEntry): number {
  if (!entry || !Number.isFinite(entry.sd) || entry.sd <= 0) return 50
  return 50 + (10 * (raw - entry.mean)) / entry.sd
}

/**
 * T 分 → 人群百分位（1~99，未取整）。
 * 保留小数是为了让 scoreLevel 的 int 截断与参考实现一致；展示时再四舍五入。
 *
 * 与参考实现的两处有意偏离（均在其输出本身不成立的区间内）：
 *  1. 三次多项式在 T≈70.94 处取得极大值 99.67，之后转为下降（T=73 时回落到 98.93）。
 *     这是拟合曲线的尾部伪影，不代表「分数更高、百分位更低」。因此 T 超过极值点后
 *     直接返回 99，避免出现非单调的百分位。
 *  2. 多项式在 T∈[69,73] 会给出 >99 的值，在 T=32 附近给出 <2 的值；统一夹到 [1,99]。
 */
const T_PEAK = 70.94
export function percentile(t: number): number {
  if (!Number.isFinite(t)) return 50
  if (t < T_CLAMP_MIN) return 1
  if (t > T_CLAMP_MAX || t > T_PEAK) return 99
  const p = C1 - C2 * t + C3 * t * t - C4 * t * t * t
  return Math.min(99, Math.max(1, p))
}

export type ScoreLevel = 'low' | 'average' | 'high'
/**
 * 等级判定作用于「百分位」而非 T 分。
 *
 * 参考实现里 facet.py personality() 先按 T 分写了一版等级，随后 big_five_level()
 * 又用百分位覆盖了它（facet 与 domain 都是），最终对外输出的是百分位口径。
 * 这里直接实现最终口径，并保留 int 截断以与参考实现逐位一致
 * （例如 pct=55.9 → trunc 55 → average，而非 high）。
 */
export function scoreLevel(pct: number): ScoreLevel {
  const v = Math.trunc(pct)
  if (v < LEVEL_LOW) return 'low'
  if (v <= LEVEL_HIGH) return 'average'
  return 'high'
}

/** 便捷组合：原始分 → { t, pct(展示用整数), pctRaw, level } */
export function normScore(
  raw: number,
  entry: NormEntry
): { t: number; pct: number; pctRaw: number; level: ScoreLevel } {
  const t = tScore(raw, entry)
  const pctRaw = percentile(t)
  return { t: Math.round(t * 10) / 10, pct: Math.round(pctRaw), pctRaw, level: scoreLevel(pctRaw) }
}
