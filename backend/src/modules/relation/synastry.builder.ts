/**
 * 双人合盘叙事构建器（Synastry）
 *
 * 输入：一次合盘计算出的 detail（含 romance/friendship/workplace/radarA/radarB/typeA?/typeB?）
 * 输出：一组 ReportBlock[]，前端在 gauge/环形/雷达之后渲染，把分数翻译成可读的关系报告。
 */
import { ReportBuilder, ReportBlock } from '../report/report.renderer'

export interface SynastryInput {
  model?: string
  quizCode?: string
  compatScore: number
  romance: number
  friendship: number
  workplace: number
  radarA?: Record<string, number>
  radarB?: Record<string, number>
  typeA?: string
  typeB?: string
}

const DIM_ZH: Record<string, string> = {
  openness: '开放性', conscientiousness: '尽责性', extraversion: '外向性',
  agreeableness: '宜人性', neuroticism: '神经质',
  E: '外向', I: '内向', S: '实感', N: '直觉', T: '思考', F: '情感', J: '判断', P: '感知',
  psych_age: '心理年龄'
}
function zh(code: string): string {
  return DIM_ZH[code] || code
}

function overviewTier(score: number): string {
  if (score >= 85) return '天生一对——你们的相处像自带默契滤镜，怎么待着都舒服。'
  if (score >= 70) return '相当合拍——大方向同频，小差异反而让关系更有意思。'
  if (score >= 55) return '各有节奏——需要一点主动和耐心，磨合到位会越来越顺。'
  return '需要用心磨合——磁场不同不代表不合适，坦诚沟通就是你们的解法。'
}

function sceneCopy(kind: 'romance' | 'friendship' | 'workplace', s: number): string {
  if (kind === 'romance') {
    if (s >= 88) return '天生一对，甜度爆表——你们的相处自带心动滤镜。'
    if (s >= 75) return '相当来电，火花不少——用心经营会越来越甜。'
    if (s >= 60) return '各有节奏，需要一点主动——多制造共同回忆会升温。'
    return '磁场不同，但差异也可以是吸引——坦诚表达需求是关键。'
  }
  if (kind === 'friendship') {
    if (s >= 90) return '灵魂搭子级别，几乎无话不谈。'
    if (s >= 78) return '很聊得来，是彼此舒服的存在。'
    if (s >= 65) return '合得来，也各有各的小世界。'
    return '频率不同，慢慢磨合也能成为特别的朋友。'
  }
  if (s >= 90) return '黄金搭档，配合默契、互相补位。'
  if (s >= 78) return '协作顺畅，是彼此靠谱的队友。'
  if (s >= 65) return '各有分工，明确边界会更高效。'
  return '风格差异较大，先对齐目标再分工会顺很多。'
}

/** 高光/磨合维度分析：取双方雷达的交集维度按差值排序 */
function dimGapAnalysis(a?: Record<string, number>, b?: Record<string, number>) {
  const highlights: { code: string; a: number; b: number; gap: number }[] = []
  const frictions: { code: string; a: number; b: number; gap: number }[] = []
  if (!a || !b) return { highlights, frictions }
  const keys = Object.keys(a).filter((k) => k in b)
  const rows = keys.map((k) => ({ code: k, a: Math.round(a[k]), b: Math.round(b[k]), gap: Math.abs(a[k] - b[k]) }))
  for (const r of rows.slice().sort((x, y) => x.gap - y.gap)) {
    if (r.gap <= 15 && highlights.length < 3) highlights.push(r)
  }
  for (const r of rows.slice().sort((x, y) => y.gap - x.gap)) {
    if (r.gap >= 25 && frictions.length < 2) frictions.push(r)
  }
  return { highlights, frictions }
}

/** 有向维度差：返回「TA 更高」与「你更高」两组显著维度 */
function directedGap(a?: Record<string, number>, b?: Record<string, number>) {
  const taHigher: { code: string; a: number; b: number; gap: number }[] = []
  const youHigher: { code: string; a: number; b: number; gap: number }[] = []
  if (!a || !b) return { taHigher, youHigher }
  const keys = Object.keys(a).filter((k) => k in b)
  for (const k of keys) {
    const av = Math.round(a[k])
    const bv = Math.round(b[k])
    const diff = bv - av
    if (diff >= 15) taHigher.push({ code: k, a: av, b: bv, gap: diff })
    else if (diff <= -15) youHigher.push({ code: k, a: av, b: bv, gap: -diff })
  }
  taHigher.sort((x, y) => y.gap - x.gap)
  youHigher.sort((x, y) => y.gap - x.gap)
  return { taHigher: taHigher.slice(0, 3), youHigher: youHigher.slice(0, 3) }
}

function mbtiPairNote(typeA: string, typeB: string): string {
  const same = typeA === typeB
  const sharedFn = [...typeA].filter((ch, i) => ch === typeB[i]).length
  if (same) return `你们同为 ${typeA}——理解彼此的默契度极高，像照镜子一样懂对方的开关。要留心的是：相似也意味着盲区相同，偶尔需要一个"外部视角"来打破循环。`
  if (sharedFn >= 3) return `${typeA} 与 ${typeB} 只差一个字母——你们大部分频道一致，那一点不同恰好补上对方的缺口，是很舒服的组合。`
  if (sharedFn <= 1) return `${typeA} 与 ${typeB} 差异明显——一个偏理性/一个偏感性，或一个爱计划/一个爱随性。差异带来新鲜也带来摩擦，关键是把"不一样"当成资源而非分歧。`
  return `${typeA} 与 ${typeB} 各有侧重——你们在某些维度互补、某些维度需要磨合，属于"越处越懂"的类型。`
}

/**
 * 构建合盘叙事块。
 */
export function buildSynastry(input: SynastryInput): ReportBlock[] {
  const b = new ReportBuilder()
  const { compatScore, romance, friendship, workplace, radarA, radarB, typeA, typeB, model } = input

  // 关系总览
  b.text(`你们的综合契合度 ${compatScore} 分。${overviewTier(compatScore)}`, '关系总览')

  // 三大场景逐一解读
  b.text(sceneCopy('romance', romance), `恋爱契合 · ${romance}`)
  b.text(sceneCopy('friendship', friendship), `友情契合 · ${friendship}`)
  b.text(sceneCopy('workplace', workplace), `职场契合 · ${workplace}`)

  // 高光 / 磨合维度
  const { highlights, frictions } = dimGapAnalysis(radarA, radarB)
  if (highlights.length) {
    const lines = highlights.map((h) => `· ${zh(h.code)}：你 ${h.a} / TA ${h.b}，几乎同频`).join('\n')
    b.text(lines, '你们的高光维度')
  }
  if (frictions.length) {
    const lines = frictions.map((f) => `· ${zh(f.code)}：你 ${f.a} / TA ${f.b}，差异明显`).join('\n')
    b.text(`${lines}\n差异不是问题，被忽略才是——在这些点上多给彼此一点解释和空间。`, '需要磨合的地方')
  }

  // 双视角解读：从各自角度看这段关系
  const { taHigher, youHigher } = directedGap(radarA, radarB)
  if (taHigher.length) {
    const lines = taHigher.map((d) => `· TA 的「${zh(d.code)}」更突出（TA ${d.b} / 你 ${d.a}）`).join('\n')
    b.text(
      `${lines}\n在这些方面，TA 往往能带给你新的视角和补位。多欣赏这份不同，它正是 TA 吸引你的地方。`,
      '你眼中的 TA'
    )
  }
  if (youHigher.length) {
    const lines = youHigher.map((d) => `· 你的「${zh(d.code)}」更突出（你 ${d.a} / TA ${d.b}）`).join('\n')
    b.text(
      `${lines}\n在 TA 眼里，你在这些方面更主动、更有存在感。适度放慢半拍、给 TA 空间，你的优势会更被欣赏而非感到压力。`,
      'TA 眼中的你'
    )
  }
  // 相处提案：给双方各自可执行的一条建议
  if (taHigher.length || youHigher.length) {
    const forYou = youHigher[0]
      ? `在「${zh(youHigher[0].code)}」上你更强势，试着多问一句 TA 的想法，把主导让出一点点。`
      : '你们比较同频，别把默契当理所当然，主动表达需求会让 TA 更安心。'
    const forTa = taHigher[0]
      ? `在「${zh(taHigher[0].code)}」上 TA 更投入，你可以主动接住 TA 的这份能量，给予肯定与回应。`
      : 'TA 和你节奏相近，偶尔主动制造一点新鲜感，关系会更有火花。'
    b.versus([{ name: '给你的建议', desc: forYou }], [{ name: '给 TA 的建议', desc: forTa }], '相处提案 · 给你', '相处提案 · 给 TA')
  }

  // 关系关键词
  const chips: string[] = []
  chips.push(compatScore >= 85 ? '灵魂搭子' : compatScore >= 70 ? '合拍' : '慢热升温')
  if (romance >= 85) chips.push('心动感十足')
  if (friendship >= 88) chips.push('无话不谈')
  if (workplace >= 88) chips.push('黄金搭档')
  if (frictions.length) chips.push('差异互补')
  b.chips(Array.from(new Set(chips)).slice(0, 6), '关系关键词')

  // 相处小建议
  const topFriction = frictions[0]
  const advice = topFriction
    ? `你们在「${zh(topFriction.code)}」上差得最多，日常最容易在这里产生误会。约定一个"暂停手势"，情绪上头时先各退一步，再回来把话说清楚。`
    : '你们整体很同频，别把默契当理所当然——定期制造一点新鲜的共同体验，关系会一直保鲜。'
  b.text(advice, '相处小建议')

  // MBTI 专属配对动力
  if (model === 'mbti_matrix' && typeA && typeB) {
    b.text(mbtiPairNote(typeA, typeB), '你俩的配对动力')
  }

  // 免责声明
  b.text('合盘结果基于双方测评推算，仅供关系探索与娱乐参考，真实关系永远比任何分数更丰富。', '温馨提示')

  return b.build()
}
