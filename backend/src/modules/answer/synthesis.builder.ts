/**
 * 综合人格档案构建器（Persona Synthesis）
 *
 * 输入：用户每种测试的最新一条已完成记录（已去重）。
 * 输出：一组 ReportBlock[]，与单测试报告同构，前端复用块渲染。
 *
 * 核心：把跨框架（MBTI / 大五 / 恋爱观 / 霍兰德 / 灵魂动物 / 社交能量…）的
 * 结果融合成一份连贯的人格叙事 + 全维雷达 + 优势矩阵 —— 单测试项目无法提供的差异点。
 */
import { ReportBuilder, ReportBlock } from '../report/report.renderer'
import { MBTI_CONTENT, MBTI_CATCHPHRASE, MBTI_MATCH_NAME, Trait } from './mbti-content'
import { TYPE_CONTENT, TYPE_CATCHPHRASE } from './type-content'
import { FACET_NAMES, DOMAIN_CODE } from './norm/ipip-neo.layout'
import { DOMAIN_ORDER } from './norm/ipip-neo.norm'

/** facet 全码 → 中文名（如 neuroticism.anxiety → 焦虑），由 layout 构建 */
const FACET_ZH: Record<string, string> = (() => {
  const out: Record<string, string> = {}
  for (const dom of DOMAIN_ORDER) {
    for (const f of FACET_NAMES[dom]) out[`${DOMAIN_CODE[dom]}.${f.key}`] = f.zh
  }
  return out
})()

export interface SynthRecord {
  quizCode: string
  quizTitle: string
  dimensionScores: Record<string, { raw: number; pct: number }> | null
  typeResult: Record<string, any> | null
}

const BIG5_ORDER = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism']

const DIM_ZH: Record<string, string> = {
  openness: '开放性', conscientiousness: '尽责性', extraversion: '外向性',
  agreeableness: '宜人性', neuroticism: '神经质',
  E: '外向', I: '内向', S: '实感', N: '直觉', T: '思考', F: '情感', J: '判断', P: '感知'
}

function zh(code: string): string {
  return DIM_ZH[code] || code
}

/** 统一大五来源：优先完整版（带常模、更精细），否则快测；两者 domain 码一致 */
function big5Source(records: SynthRecord[]): SynthRecord | null {
  return (
    records.find((r) => r.quizCode === 'big5_120') ||
    records.find((r) => r.quizCode === 'big5') ||
    null
  )
}
/** 该大五来源是否带人群常模（big5_120 且用户提供了人口学） */
function isNormSource(r: SynthRecord | null): boolean {
  return !!(r?.typeResult as any)?.norm
}
/** 大五来源中仅取 5 个 domain 的分数条目（剔除 facet） */
function big5DomainEntries(r: SynthRecord | null): Array<[string, { raw: number; pct: number }]> {
  if (!r?.dimensionScores) return []
  return BIG5_ORDER.map((code) => [code, r.dimensionScores![code]] as [string, { raw: number; pct: number }]).filter(
    (e) => !!e[1]
  )
}
/** big5_120 常模明细里最突出的 facet（按百分位），用于叙事点睛 */
function topFacet(r: SynthRecord | null): { zh: string; pct: number } | null {
  const facets = (r?.typeResult as any)?.norm?.facets
  if (!facets) return null
  let bestKey = ''
  let bestPct = -1
  for (const [code, info] of Object.entries(facets) as [string, any][]) {
    const pct = Number(info?.pct)
    if (Number.isFinite(pct) && pct > bestPct) {
      bestPct = pct
      bestKey = code
    }
  }
  if (!bestKey) return null
  return { zh: FACET_ZH[bestKey] || bestKey.split('.').pop() || bestKey, pct: bestPct }
}

function traitName(t: Trait | string): string {
  return typeof t === 'string' ? t : t.name
}

function normTrait(t: Trait | string): Trait {
  return typeof t === 'string' ? { name: t, desc: '' } : t
}

/** 取一条记录的富内容（MBTI 专属 / 其它量表通用），无类型则 null */
function contentOf(r: SynthRecord): { strengths: (Trait | string)[]; weaknesses: (Trait | string)[] } | null {
  const type = (r.typeResult?.type as string) || ''
  if (!type) return null
  if (r.quizCode === 'mbti16') return MBTI_CONTENT[type] || null
  return TYPE_CONTENT[type] || null
}

/** 全维雷达：跨测试挑选核心维度归一到 0~100，最多 8 轴 */
function buildCrossRadar(records: SynthRecord[]): { dims: string[]; values: Record<string, number> } {
  const seen = new Set<string>()
  const dims: string[] = []
  const values: Record<string, number> = {}
  const push = (name: string, value: number) => {
    if (!name || seen.has(name)) return
    seen.add(name)
    dims.push(name)
    values[name] = Math.min(100, Math.max(0, Math.round(value)))
  }
  // 大五五维（优先完整版 big5_120，否则快测 big5）
  const big5 = big5Source(records)
  for (const [code, s] of big5DomainEntries(big5)) {
    push(zh(code), s.pct)
  }
  // MBTI 四维（取主导极的强度）
  const mbti = records.find((r) => r.quizCode === 'mbti16')
  if (mbti?.dimensionScores) {
    const pairs: [string, string][] = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']]
    for (const [a, c] of pairs) {
      const pa = mbti.dimensionScores[a]?.pct
      const pc = mbti.dimensionScores[c]?.pct
      const va = pa != null ? pa : pc != null ? 100 - pc : 50
      const domLeft = va >= 50
      push(zh(domLeft ? a : c), domLeft ? va : 100 - va)
    }
  }
  // 其它单类型测试：取最高维度 pct，命名用类型标签（排除大五两档，避免乱轴/双计）
  for (const r of records) {
    if (r.quizCode === 'big5' || r.quizCode === 'big5_120' || r.quizCode === 'mbti16' || !r.dimensionScores) continue
    const top = Object.entries(r.dimensionScores).sort((x, y) => y[1].pct - x[1].pct)[0]
    if (top) push(r.typeResult?.label || zh(top[0]) || r.quizTitle, top[1].pct)
  }
  return { dims: dims.slice(0, 8), values }
}

/** 跨框架叙事：仅使用用户实际完成的框架，缺失从句自动省略 */
function buildNarrative(records: SynthRecord[]): string {
  const parts: string[] = []
  const find = (code: string) => records.find((r) => r.quizCode === code)
  const mbti = find('mbti16')
  if (mbti?.typeResult?.type) parts.push(`你的认知底色是 ${mbti.typeResult.type}「${mbti.typeResult.label}」`)
  const big5 = big5Source(records)
  const es = big5DomainEntries(big5).sort((a, b) => b[1].pct - a[1].pct)
  if (es.length) {
    const hi = es[0]
    const lo = es[es.length - 1]
    const norm = isNormSource(big5)
    if (norm) {
      // 常模版：人群百分位口径
      let s = `大五画像里，你的「${zh(hi[0])}」在同龄同性别人群中约处于第 ${hi[1].pct} 百分位`
      if (hi[1].pct - lo[1].pct >= 8) s += `，而「${zh(lo[0])}」约在第 ${lo[1].pct} 百分位`
      const tf = topFacet(big5)
      if (tf) s += `；细分面里「${tf.zh}」尤为突出`
      parts.push(s)
    } else if (hi[1].pct - lo[1].pct >= 8) {
      parts.push(`大五画像里，你的「${zh(hi[0])}」尤为突出（${hi[1].pct}），而「${zh(lo[0])}」相对低一些（${lo[1].pct}）`)
    } else {
      parts.push(`大五画像里，你的五个维度较为均衡，其中「${zh(hi[0])}」略微领先（${hi[1].pct}）`)
    }
  }
  const love = find('love_view')
  if (love?.typeResult?.label) parts.push(`走进关系时，你偏向「${love.typeResult.label}」`)
  const holland = find('holland')
  if (holland?.typeResult?.label) parts.push(`职业旨趣上你属于「${holland.typeResult.label}」`)
  const animal = find('soul_animal')
  if (animal?.typeResult?.label) parts.push(`若用一种动物形容，你更像「${animal.typeResult.label}」`)
  const social = find('social_energy')
  if (social?.typeResult?.label) parts.push(`社交能量上，你是「${social.typeResult.label}」`)
  if (!parts.length) return ''
  return `把你完成的这些测试拼在一起看——${parts.join('；')}。这些侧面彼此印证，共同勾勒出一个立体而完整的你。`
}

/** 跨测试汇总优势与成长项，去重取 Top N */
function collectTraits(records: SynthRecord[]): { strengths: Trait[]; weaknesses: Trait[] } {
  const strengths: Trait[] = []
  const weaknesses: Trait[] = []
  const sSeen = new Set<string>()
  const wSeen = new Set<string>()
  for (const r of records) {
    const c = contentOf(r)
    if (!c) continue
    for (const t of c.strengths || []) {
      const n = traitName(t)
      if (n && !sSeen.has(n)) { sSeen.add(n); strengths.push(normTrait(t)) }
    }
    for (const t of c.weaknesses || []) {
      const n = traitName(t)
      if (n && !wSeen.has(n)) { wSeen.add(n); weaknesses.push(normTrait(t)) }
    }
  }
  return { strengths: strengths.slice(0, 5), weaknesses: weaknesses.slice(0, 5) }
}

/** 关键词云：聚合各测试类型标签，去重 */
function collectChips(records: SynthRecord[]): string[] {
  const out: string[] = []
  for (const r of records) {
    const label = r.typeResult?.label
    if (label) out.push(String(label))
  }
  const big5 = big5Source(records)
  const es = big5DomainEntries(big5).sort((a, b) => b[1].pct - a[1].pct)
  if (es.length) {
    const top = es[0]
    if (top[1].pct >= 60) out.push('高' + zh(top[0]).replace(/性$/, ''))
  }
  return Array.from(new Set(out)).slice(0, 8)
}

/** MBTI 某轴的高分极百分位（缺则用对立极反推） */
function mbtiHighPct(ms: Record<string, { raw: number; pct: number }>, hi: string, lo: string): number {
  const a = ms[hi]?.pct
  const c = ms[lo]?.pct
  return a != null ? a : c != null ? 100 - c : 50
}

/**
 * 跨测一致性校验：大五 ↔ MBTI 的 4 组对应构念是否同向。
 * 仅当同时存在大五来源与 MBTI 时产出一个 text 块，否则返回 null。
 */
function buildConsistency(records: SynthRecord[]): { title: string; content: string } | null {
  const big5 = big5Source(records)
  const mbti = records.find((r) => r.quizCode === 'mbti16')
  if (!big5?.dimensionScores || !mbti?.dimensionScores) return null
  const ms = mbti.dimensionScores
  const pairs = [
    { d: 'extraversion', hi: 'E', lo: 'I', zh: '外向倾向' },
    { d: 'openness', hi: 'N', lo: 'S', zh: '开放/求新' },
    { d: 'conscientiousness', hi: 'J', lo: 'P', zh: '条理/自律' },
    { d: 'agreeableness', hi: 'F', lo: 'T', zh: '共情/随和' }
  ]
  const lines: string[] = []
  let agree = 0
  for (const p of pairs) {
    const b5 = big5.dimensionScores[p.d]?.pct
    if (b5 == null) continue
    const mp = mbtiHighPct(ms, p.hi, p.lo)
    const ok = b5 >= 50 === (mp >= 50)
    if (ok) agree++
    lines.push(`· ${p.zh}：大五 ${Math.round(b5)} ↔ MBTI ${Math.round(mp)} —— ${ok ? '一致 ✓' : '略有出入'}`)
  }
  if (!lines.length) return null
  const head =
    agree >= 3
      ? '两套独立框架高度吻合——这些特质在你身上相当稳定，结果更可信。'
      : agree === 2
        ? '多数维度一致，个别有出入，可能反映不同情境下的你。'
        : '两套框架出入较多——也许你正处在变化期，或不同测试触发了你的不同侧面。'
  return { title: '跨测一致性校验', content: `${head}\n${lines.join('\n')}` }
}

/**
 * 构建综合人格档案块。
 * @param records 已去重的每种测试最新记录
 * @param level   1=初始画像（单测试），2=完整跨框架推演（≥2 测试）
 */
export function buildSynthesis(records: SynthRecord[], level: number): ReportBlock[] {
  const b = new ReportBuilder()
  const count = records.length
  const mbti = records.find((r) => r.quizCode === 'mbti16')
  const mbtiType = (mbti?.typeResult?.type as string) || ''

  // 大标签
  const heroLabel = mbtiType ? `${mbtiType} · 综合人格档案` : '综合人格档案'
  b.hero(heroLabel, `融合了你 ${count} 份测试的立体自画像`)

  // 题记
  b.quote('「你不是某一个标签，而是所有侧面叠加出的、独一无二的整体。」')

  // 一句话人设（优先 MBTI 梗，其次任一有梗的类型）
  const catchphrase = MBTI_CATCHPHRASE[mbtiType] ||
    records.map((r) => TYPE_CATCHPHRASE[(r.typeResult?.type as string) || '']).find(Boolean)
  if (catchphrase) b.tagline(catchphrase)

  // 关键词云
  const chips = collectChips(records)
  if (chips.length) b.chips(chips, '你的人格关键词')

  // 跨框架叙事
  const narrative = buildNarrative(records)
  if (narrative) b.text(narrative, '你的完整画像')

  // 跨测一致性校验（大五 + MBTI 同时存在时）
  const cons = buildConsistency(records)
  if (cons) b.text(cons.content, cons.title)

  // 全维雷达（至少 3 轴才展示）
  const radar = buildCrossRadar(records)
  if (radar.dims.length >= 3) b.radar(radar.dims, radar.values, '全维人格雷达')

  // 优势矩阵 vs 成长边界
  const { strengths, weaknesses } = collectTraits(records)
  if (strengths.length && weaknesses.length) {
    b.versus(strengths, weaknesses, '你的天赋合集', '成长的边界')
  }

  // 灵魂契合类型（有 MBTI 时）
  const mc = mbtiType ? MBTI_CONTENT[mbtiType] : null
  if (mc?.bestMatches?.length) {
    b.matches(mc.bestMatches.map((t) => ({ type: t, name: MBTI_MATCH_NAME[t] || t })), '灵魂契合的类型')
  }

  // 档位 1：引导补全
  if (level === 1) {
    b.text(
      '这只是你的初始画像。再完成「MBTI 16 型人格」或「大五人格」，就能解锁跨维度的完整人生推演，看到一个更立体的自己。',
      '解锁完整推演'
    )
  } else {
    b.text(
      '这份档案会随你完成更多测试而不断丰满。不同框架从不同角度照见你，交汇处正是最真实的你。',
      '写在最后'
    )
  }

  // 合规
  b.text(
    '本档案由你已完成的测试聚合生成，仅供自我探索与娱乐参考，不构成任何医疗或心理诊断建议。',
    '温馨提示'
  )

  return b.build()
}
