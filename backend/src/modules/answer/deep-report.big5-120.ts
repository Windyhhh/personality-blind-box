/**
 * big5_120（IPIP-NEO-120）深度付费报告构建器（纯函数，可单测）。
 *
 * 只使用 5 个 domain + facet 明细，杜绝把 facet 当维度轴/条。
 * 神经质为反向效价：高分=情绪波动大，优势/建议措辞据此翻转。
 * 有常模（record.typeResult.norm）时用「第 N 百分位」口径，否则用相对分。
 */
import { Quiz } from '../quiz/quiz.entity'
import { AnswerRecord } from './answer-record.entity'
import { ReportBuilder, ReportBlock } from '../report/report.renderer'
import { dimZh } from './dimension.dict'
import { BIG5_120_DOMAIN_SUMMARY, BIG5_120_FACET_GLOSS } from './free-report.builder'
import { DOMAIN_ORDER } from './norm/ipip-neo.norm'
import { DOMAIN_CODE, FACET_NAMES } from './norm/ipip-neo.layout'

type Lvl = 'high' | 'average' | 'low'
const REVERSED = new Set(['neuroticism'])

function levelOf(pct: number): Lvl {
  const v = Math.trunc(pct)
  if (v < 45) return 'low'
  if (v <= 55) return 'average'
  return 'high'
}
/** 效价折算：神经质越低越"正向"，其余越高越"正向" */
function adj(code: string, pct: number): number {
  return REVERSED.has(code) ? 100 - pct : pct
}

/** 域级深剖的影响/建议话术（按 domain + 是否正向侧） */
const DOMAIN_DEEP: Record<string, { hi: { impact: string; tip: string }; lo: { impact: string; tip: string } }> = {
  openness: {
    hi: { impact: '好奇心与审美是你的引擎，但过多可能性也会让你难以收敛、迟迟不落地', tip: '给发散设一个截止点，逼自己把一个点子做完再开下一个' },
    lo: { impact: '你务实、可靠，偏爱经过验证的方法，代价是偶尔错过新机会', tip: '每月主动尝一件"没做过的小事"，低成本地给自己开一扇窗' }
  },
  conscientiousness: {
    hi: { impact: '自律与条理让你交付稳定，但标准过高时容易累己也累人', tip: '区分"必须做好"与"够用就行"，把完美留给真正重要的事' },
    lo: { impact: '你灵活、不被流程绑住，但关键节点容易缺少缓冲', tip: '只给最重要的目标加一个"最小计划"，其余保持随性' }
  },
  extraversion: {
    hi: { impact: '你在人群中充电、带动气氛，但也可能忽略独处与深度', tip: '主动留出无社交的整块时间，让表达之外也有沉淀' },
    lo: { impact: '你享受独处、深度胜过热闹，但机会常藏在关系里', tip: '用你舒服的方式（小范围、一对一）维护少量高质量连接' }
  },
  agreeableness: {
    hi: { impact: '共情与信任让你被喜欢，但过度迁就会压抑自己的需要', tip: '练习在小事上先表达自己的偏好，关系反而更健康' },
    lo: { impact: '你直率、就事论事，但容易被读作强硬', tip: '表达立场前先接住对方情绪一句，同样的话会顺很多' }
  },
  neuroticism: {
    // hi = 高神经质（情绪波动大，属"需留心"侧）；lo = 低神经质（情绪稳定，属"正向"侧）
    hi: { impact: '你感受细腻、信号强烈，这是敏锐，也更容易内耗与被压力击中', tip: '给情绪固定出口（运动/书写/倾诉）+ 规律作息，是最有效的稳定器' },
    lo: { impact: '你情绪底盘稳、抗压强，是团队的定心丸，偶尔也会显得不够敏感', tip: '在他人情绪波动时多一点主动关照，你的稳定会更有温度' }
  }
}

/** 取一个 domain 的百分位/分数（domain 键在 dimensionScores 内） */
function domainPct(record: AnswerRecord, code: string): number {
  return record.dimensionScores?.[code]?.pct ?? 50
}

/** 某 domain 下最高/最低 facet（优先 norm.facets，否则 dimensionScores 的 facet 键） */
function facetExtremes(record: AnswerRecord, domCode: string, domLetter: keyof typeof FACET_NAMES) {
  const norm = (record.typeResult as any)?.norm
  const items = FACET_NAMES[domLetter].map((f) => {
    const full = `${domCode}.${f.key}`
    const pct = norm?.facets?.[full]?.pct ?? record.dimensionScores?.[full]?.pct ?? 50
    return { zh: f.zh, full, pct: Number(pct) }
  })
  const sorted = [...items].sort((a, b) => b.pct - a.pct)
  return { top: sorted[0], bottom: sorted[sorted.length - 1] }
}

// __APPEND_DEEP__
/** 维度杠杆动作：把"最强维度"用出去的具体动作（正向侧；神经质取低分=稳定侧） */
const DOMAIN_LEVERAGE: Record<string, string> = {
  openness: '本周把一个搁置的点子做成一个小样（草稿/原型/demo 都行），并公开分享一次，让创造力被看见',
  conscientiousness: '本周主动认领一个需要长期跟进的目标，用你的执行力把它拆成里程碑并交付第一个',
  extraversion: '本周牵头组织一次小范围协作或聚会，把你的社交能量转成一次实际的影响力',
  agreeableness: '本周在一次分歧里主动当"润滑剂"，用你的共情促成一个双方都满意的结果',
  neuroticism: '本周在一件高压的事情上主动当那个稳住节奏的人——你的镇定就是团队的锚'
}


export function buildBig5120Deep(quiz: Quiz, record: AnswerRecord): ReportBlock[] {
  const b = new ReportBuilder()
  const hasNorm = !!(record.typeResult as any)?.norm
  const pctText = (p: number) => (hasNorm ? `第 ${p} 百分位` : `${p} 分`)

  // 域数组（按效价从高到低排，用于优势/盲区挑选）
  const domains = DOMAIN_ORDER.map((letter) => {
    const code = DOMAIN_CODE[letter]
    const pct = domainPct(record, code)
    return { letter, code, pct, adj: adj(code, pct), level: levelOf(pct) }
  })
  const byValence = [...domains].sort((a, c) => c.adj - a.adj)

  // 1. hero + 导语
  b.hero('大五人格 · 深度报告', 'IPIP-NEO-120 · DEEP REPORT')
  b.text(
    '这是属于你的大五深度报告。相比免费概览，这里会把五个维度逐一拆到"表现—影响—建议"，' +
      '点出每个维度里最突出与最不明显的细分面，并给你一份可直接照做的成长清单。' +
      '把它当作一面镜子而非标签：看见即是改变的开始。',
    '导语'
  )

  // 2. 五维雷达（domain 百分位）
  b.radar(
    domains.map((d) => d.code),
    Object.fromEntries(domains.map((d) => [d.code, d.pct])),
    hasNorm ? '五维画像 · 人群百分位' : '五维画像 · 相对位置',
    Object.fromEntries(domains.map((d) => [d.code, dimZh(d.code)]))
  )

  // 3. 域级深剖 ×5（含 facet 透视）
  let n = 0
  for (const d of domains) {
    n++
    const summary = BIG5_120_DOMAIN_SUMMARY[d.code][d.level]
    // 正向侧判断：神经质取低分侧为正向
    const positiveSide = REVERSED.has(d.code) ? d.level === 'low' : d.level === 'high'
    const mid = d.level === 'average'
    const deep = DOMAIN_DEEP[d.code]
    const impact = mid ? '你在这一维度处于中间地带，能按情境灵活切换，代价是有时立场不够鲜明' : positiveSide ? deep.hi.impact : deep.lo.impact
    const tip = mid ? '在真正重要的事上主动选边，会让你更有存在感' : positiveSide ? deep.hi.tip : deep.lo.tip
    const ex = facetExtremes(record, d.code, d.letter)
    const topGloss = BIG5_120_FACET_GLOSS[ex.top.full] ? `（${BIG5_120_FACET_GLOSS[ex.top.full]}）` : ''
    const facetLine = `细分面里，「${ex.top.zh}」${topGloss}最突出（${pctText(ex.top.pct)}），「${ex.bottom.zh}」最不明显（${pctText(ex.bottom.pct)}）。`
    b.text(`${dimZh(d.code)}（${pctText(d.pct)}）：${summary}\n${impact}。\n${facetLine}\n建议：${tip}。`, `深度剖析 ${n} · ${dimZh(d.code)}`)
  }

  // 4. 优势全景（效价最高的 2 个）
  const strong = byValence.slice(0, 2)
  b.text(
    '你最值得放大的部分：\n' +
      strong
        .map((d) => `· 【${dimZh(d.code)}】${stripName(d.code)} 把它放到你最在意的目标上，让长处产生复利。`)
        .join('\n'),
    '优势全景 · 如何放大'
  )

  // 5. 盲区预警（效价最低的 2 个）
  const weak = [...byValence].reverse().slice(0, 2)
  b.text(
    '需要留心的成长边界（不是缺点）：\n' +
      weak
        .map((d) => `· 【${dimZh(d.code)}】压力大或状态低时更明显，提前预设应对会好很多。`)
        .join('\n'),
    '盲区预警 · 成长边界'
  )

  // 6. 相处 & 职场场景（E/A/C/N 组合）
  b.text(buildScene(record), '相处 & 职场说明书')

  // 7. 90 天成长路径（个性化：放大最强维度 + 改进最弱维度，valence-aware）
  const focus = byValence[byValence.length - 1]
  const anchor = byValence[0]
  const leverageAction = DOMAIN_LEVERAGE[anchor.code]
  const growTip = REVERSED.has(focus.code) ? DOMAIN_DEEP[focus.code].hi.tip : DOMAIN_DEEP[focus.code].lo.tip
  b.text(
    '一份为你定制的成长路径：\n' +
      `· 第 1 天：写下你在「${dimZh(anchor.code)}」上做成过的 3 件小事，锚定你的强项。\n` +
      `· 本周：${leverageAction}。\n` +
      `· 第 30 天：把注意力转向「${dimZh(focus.code)}」——${growTip}，每天一次、小到不可能失败。\n` +
      `· 第 90 天：回看记录，你会看到强项更稳、留心项不再卡你。改变靠的是可持续的小步。`,
    '90 天成长路径 · 为你定制'
  )

  // 8. 参照与免责
  if (hasNorm) {
    b.text(
      '百分位参照 Johnson 的 IPIP-NEO-120 常模（按你的性别与年龄段选表），该常模建立在英文作答样本上；' +
        '中文题目为本项目翻译，跨语言等值性未经正式验证，百分位应视为近似参照。',
      '关于你的百分位'
    )
  }
  b.text('本报告仅供自我探索与娱乐参考，不构成医疗、心理诊断建议。如需专业帮助，请拨打全国心理援助热线 12356。', '温馨提示')
  return b.build()
}

/** 优势句里对该维度的一句强化描述 */
function stripName(code: string): string {
  const map: Record<string, string> = {
    openness: '你的创造力与开放视野是稀缺资源，',
    conscientiousness: '你的自律与执行力让人放心，',
    extraversion: '你的社交能量能带动一整个场，',
    agreeableness: '你的共情与协作让人愿意靠近，',
    neuroticism: '你的情绪稳定是团队的定心丸，'
  }
  return map[code] || ''
}

/** 由 E/A/C/N 组合生成相处/职场场景文案 */
function buildScene(record: AnswerRecord): string {
  const p = (c: string) => record.dimensionScores?.[c]?.pct ?? 50
  const E = p('extraversion')
  const A = p('agreeableness')
  const C = p('conscientiousness')
  const N = p('neuroticism')
  const social =
    E >= 55 ? '你在关系里主动、外放，愿意先开口——记得也给对方表达的空隙' : E <= 45 ? '你慢热、偏爱深度交流，别人若给你独处与耐心，会更容易走近你' : '你能social也能独处，按心情切换'
  const care =
    A >= 55 ? '你体贴、容易信任，但要学会为自己的需要发声' : A <= 45 ? '你直率、就事论事，表达前先接住情绪会更顺' : '你对人有分寸、亲疏有别'
  const work =
    C >= 55 ? '职场上你交付稳定、值得托付，注意别被完美主义拖住节奏' : C <= 45 ? '你灵活有创意，给关键节点补一点计划性会更稳' : '你能张弛有度'
  const stress =
    N >= 55 ? '高压时你情绪反应较强，提前安排减压与支持系统很重要' : '高压场合你相对镇定，是可依靠的锚点'
  return `相处：${social}；${care}。\n职场：${work}；${stress}。`
}
