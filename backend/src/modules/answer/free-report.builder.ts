/**
 * 免费报告装配（模板块）。纯函数：输入 quiz + 维度分 + 类型结果，输出 ReportBlock[]。
 * P0 用模板规则生成；P1 可接 AI 润色。
 */
import { Quiz } from '../quiz/quiz.entity'
import { ReportBuilder, DomainFacetsView, FacetView } from '../report/report.renderer'
import { MBTI_CONTENT, MBTI_MATCH_NAME, MBTI_CATCHPHRASE, buildFuncStack } from './mbti-content'
import { TYPE_CONTENT, TypeContent, QUIZ_INTRO, TYPE_CATCHPHRASE } from './type-content'
import {
  dimZh,
  dimCopy,
  stripDimPrefix,
  prominenceWord,
  dimAdvice,
  shortTag,
  isGenericQuiz,
  MODULE_BY_CODE
} from './dimension.dict'
import { DOMAIN_ORDER } from './norm/ipip-neo.norm'
import { DOMAIN_CODE, FACET_NAMES } from './norm/ipip-neo.layout'

type Scores = Record<string, { raw: number; pct: number }>
type Entry = [string, { raw: number; pct: number }]

/** 分档阈值（本测评内相对位置，非人群百分位） */
const BAND_LOW = 40
const BAND_HIGH = 60
function bandLabel(pct: number): string {
  if (pct < BAND_LOW) return '偏低'
  if (pct > BAND_HIGH) return '偏高'
  return '中等'
}
/** 是否科学量表（读 quiz.config.credibility） */
function isScience(quiz: Quiz): boolean {
  return (quiz.config as any)?.credibility === 'science'
}
/** 是否趣味类测试：category=fun 且非科学量表、非临床（决定是否加趣味彩蛋） */
function isFunQuiz(quiz: Quiz): boolean {
  return (quiz as any).category === 'fun' && !isScience(quiz) && MODULE_BY_CODE.get(quiz.code)?.mapping !== 'clinical'
}
/** 是否对该测评启用相对位置分档：科学 && 非 MBTI && 非临床 */
function shouldBand(quiz: Quiz): boolean {
  return isScience(quiz) && quiz.code !== 'mbti16' && MODULE_BY_CODE.get(quiz.code)?.mapping !== 'clinical'
}
/** 分数解读教育文案（诚实口径） */
const SCORE_LITERACY =
  '· 分数反映的是你在本量表内的相对位置，而非人群百分位，也不是诊断结论。\n' +
  '· 各维度彼此独立、无高低优劣之分，请勿简单地对号入座或相互比较。\n' +
  '· 结果会随状态、阶段与作答情境自然波动，换个时间再测得到不同分数很正常。\n' +
  '· 自评量表适合用作自我探索与初步筛查的参照，不能替代专业评估与面诊。'

export function buildFreeReport(quiz: Quiz, scores: Scores, typeResult: Record<string, any> | null) {
  if (quiz.code === 'big5_120') return buildBig5120Report(quiz, scores, typeResult)
  if (MODULE_BY_CODE.get(quiz.code)?.mapping === 'index') return buildIndexReport(quiz.code, typeResult)
  if (MODULE_BY_CODE.get(quiz.code)?.mapping === 'combo') return buildComboReport(quiz.code, typeResult)
  const b = new ReportBuilder()
  const entries = Object.entries(scores).sort((a, b) => b[1].pct - a[1].pct)
  const singleDim = entries.length <= 1
  const big5Persona = quiz.code === 'big5' ? buildBig5Persona(scores) : null

  // 大标签 + 一句话结论（结论前置）
  const label = typeResult?.label
    ? String(typeResult.label)
    : quiz.code === 'big5'
      ? big5Persona!.nickname
      : entries[0]
        ? `${dimZh(entries[0][0])}主导型`
        : '探索型人格'
  b.hero(label, buildConclusion(typeResult, entries))

  // 富内容源：MBTI 用专属，其它量表用 TYPE_CONTENT
  const type = (typeResult?.type as string) || ''
  const mc = quiz.code === 'mbti16' ? MBTI_CONTENT[type] : null
  const tc = mc || TYPE_CONTENT[type] || null

  // 题记 + 人物画像（有类型富内容优先，其次测试级 QUIZ_INTRO）
  const qi = QUIZ_INTRO[quiz.code]
  if (tc?.quote) b.quote(tc.quote)
  else if (qi?.quote) b.quote(qi.quote)
  if (tc?.intro) b.text(tc.intro, '认识你自己')
  else if (qi?.intro) b.text(qi.intro, '认识你自己')

  // 一句话人设（可截图/可转发）
  const catchphrase = MBTI_CATCHPHRASE[type] || TYPE_CATCHPHRASE[type]
  if (catchphrase) b.tagline(catchphrase)
  else if (big5Persona) b.tagline(big5Persona.tagline)

  // 关键词标签
  const chips = buildChips(entries, typeResult)
  if (chips.length) b.chips(chips, '你的关键词')
  // __APPEND_BFR_1__
  const insights = buildInsights(quiz, entries, typeResult, tc)
  if (insights) b.insights(insights)
  const coldRead = buildColdRead(entries, typeResult)
  b.text(coldRead.content, coldRead.title)

  // 趣味元素（仅趣味类：category=fun 且非科学量表、非临床）
  if (isFunQuiz(quiz)) {
    const kw = typeResult?.label ? String(typeResult.label) : entries[0] ? dimZh(entries[0][0]) : undefined
    const seed = `${quiz.code}|${typeResult?.type || ''}|${entries.map((e) => e[0]).join(',')}`
    // 成就徽章
    const badges = buildBadges(entries, typeResult)
    if (badges.length) b.chips(badges, '成就徽章 🏅')
    // 游戏属性面板
    const rpg = buildRpgPanel(entries)
    if (rpg) b.bar(rpg.items, `属性面板 ⚔️ · 综合战力 ${rpg.power}`)
    // 本命 CP / 相爱相杀
    const cp = buildCP(MODULE_BY_CODE.get(quiz.code)?.types, String(typeResult?.type || ''))
    if (cp) {
      b.versus(
        [{ name: cp.best, desc: cp.bestReason }],
        [{ name: cp.clash, desc: cp.clashReason }],
        '💞 本命 CP',
        '⚡ 相爱相杀'
      )
    }
    // 网友锐评
    b.text(buildRoast(seed, kw), '网友锐评 💬')
    // 趣味运势彩蛋
    const almanac = buildFunAlmanac(seed, kw)
    b.text(almanac.content, almanac.title)
    // 分享金句（非可见块，供海报/分享标题读取）
    b.share(buildShareHook(seed, kw))
  }

  // 为什么是你（基于最高维度的表现/成因，场景化）
  if (entries.length) {
    const [topDim, top] = entries[0]
    if (singleDim) {
      b.text(
        `结果显示，此刻的你更接近「${label}」。这来自你在题目里一点点累积的选择倾向，而不是某个标准答案——换个阶段再测，结果也可能不一样。`,
        '为什么是你'
      )
    } else {
      const tag = typeResult?.label ? `你会被归为「${typeResult.label}」` : '你会呈现出这样的风格'
      const desc = stripDimPrefix(topDim, dimCopy(topDim, top.pct))
      const lead =
        top.pct >= 50
          ? `你在「${dimZh(topDim)}」上${prominenceWord(top.pct)}（${top.pct}/100）：${desc}。`
          : `你各维度较为均衡，其中「${dimZh(topDim)}」略微领先（${top.pct}/100）：${desc}。`
      b.text(
        `${lead}这也是为什么${tag}——它更多是你在日常选择里一点点累积出来的样子，而不是一个标签。`,
        '为什么是你'
      )
    }
  }

  // 主+次混合人设（generic 多类型测试；主次接近时呈现）
  if (isGenericQuiz(quiz.code) && entries.length >= 2) {
    const blend = buildBlendPersona(entries, typeResult)
    if (blend) b.text(blend, '你的混合人设')
  }

  // 人格罗盘（color_persona 专属二维 circumplex）
  if (quiz.code === 'color_persona') {
    const p = (k: string) => scores[k]?.pct ?? 50
    const cx = (p('yellow') + p('blue') - p('red') - p('green')) / 200 // 任务(+) ↔ 人本(-)
    const cy = (p('red') + p('yellow') - p('blue') - p('green')) / 200 // 外放(+) ↔ 沉稳(-)
    const quadrant =
      cx >= 0 && cy >= 0 ? '掌控推动区' : cx >= 0 && cy < 0 ? '严谨分析区' : cx < 0 && cy >= 0 ? '热情表现区' : '温和稳定区'
    b.compass(
      Math.max(-1, Math.min(1, cx)),
      Math.max(-1, Math.min(1, cy)),
      { top: '外放', bottom: '沉稳', left: '人本', right: '任务' },
      quadrant,
      '性格色彩罗盘'
    )
  }
  // 依恋罗盘（attachment_style 专属：焦虑 × 回避 二维象限）
  if (quiz.code === 'attachment_style') {
    const anx = scores['anxiety']?.pct ?? 50
    const avo = scores['avoidance']?.pct ?? 50
    const cx = Math.max(-1, Math.min(1, (avo - 50) / 50)) // 回避：右高
    const cy = Math.max(-1, Math.min(1, (anx - 50) / 50)) // 焦虑：上高
    const quadrant =
      cx >= 0 && cy >= 0 ? '恐惧型区' : cx >= 0 && cy < 0 ? '回避型区' : cx < 0 && cy >= 0 ? '焦虑型区' : '安全型区'
    b.compass(cx, cy, { top: '焦虑高', bottom: '焦虑低', left: '回避低', right: '回避高' }, quadrant, '依恋罗盘')
  }

  // __APPEND_BFR_2__

  // 雷达图
  if (quiz.code === 'mbti16') {
    // MBTI：展开为 8 轴（每组对立极 = 100 - 本极值），画像更均衡
    const pairs = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']]
    const dims: string[] = []
    const vals: Record<string, number> = {}
    for (const [a, c] of pairs) {
      const pa = scores[a]?.pct
      const pc = scores[c]?.pct
      const va = pa != null ? pa : pc != null ? 100 - pc : 50
      vals[a] = va
      vals[c] = 100 - va
      dims.push(a, c)
    }
    b.radar(dims, vals, '性格维度画像')
    b.dichotomy(buildDichotomy(scores), '四维天平 · 你的倾向')
    const fs = buildFuncStack(type)
    if (fs) b.funcStack(fs, '认知功能栈 · 你的心智齿轮')
  } else if (entries.length >= 5) {
    // ≥5 维：雷达更耐看
    b.radar(
      entries.map((e) => e[0]),
      Object.fromEntries(entries.map(([k, v]) => [k, v.pct])),
      '维度画像',
      Object.fromEntries(entries.map(([k]) => [k, dimZh(k)]))
    )
  } else if (entries.length > 1) {
    // 2–4 维：雷达退化成菱形，改用条形更清晰
    b.bar(
      entries.map(([k, v]) => ({ label: dimZh(k), value: v.pct })),
      '维度画像'
    )
  }

  // 维度逐条解读（合并为一张卡，口语化）；单维度测试不出此卡
  if (entries.length > 1) {
    const band = shouldBand(quiz)
    const lines = entries
      .slice(0, 6)
      .map(([dim, { pct }]) => `· ${dimZh(dim)}（${pct}）${band ? ` [${bandLabel(pct)}]` : ''}：${stripDimPrefix(dim, dimCopy(dim, pct))}`)
      .join('\n')
    const title = band ? '维度逐条解读 · 分档为本测评内相对位置（非人群百分位）' : '维度逐条解读'
    b.text(lines, title)
  }

  // 富内容：性格特征
  if (tc) {
    b.text(tc.characteristics.map((c) => `· ${c}`).join('\n'), '性格特征')
  }
  // __APPEND_BFR_3__

  // 优势 vs 短板（左右对照卡）
  if (tc) {
    b.versus(tc.strengths, tc.weaknesses, '你的天赋', '成长的边界')
  } else if (quiz.code === 'big5') {
    const v = buildBig5Versus(scores)
    b.versus(v.strengths, v.weaknesses, '你的天赋', '成长的边界')
    const top2 = entries.slice(0, 2).map(([d]) => dimZh(d)).join('、')
    b.text(`你的高分维度集中在 ${top2 || '多个维度'}。${bigFiveHint(entries)}`, '倾向解读')
    for (const s of buildBig5Scenarios(scores)) b.text(s.content, s.title)
  } else if (MODULE_BY_CODE.get(quiz.code)?.mapping === 'clinical') {
    // 临床自评量表：严重度解读 + 得分条 + 建议 + 强免责
    const [d, meta] = entries[0] || ['', { pct: 50 } as any]
    b.text(String(typeResult?.desc || ''), '结果解读')
    b.bar([{ label: dimZh(d), value: meta.pct }], `你的得分：${typeResult?.raw ?? '-'}`)
    if ((typeResult as any)?.advice) b.text(String((typeResult as any).advice), '给你的建议')
    b.text(
      '本量表为自评筛查工具，不能替代专业诊断。分数偏高不代表确诊，请以精神科/心理科医生的面诊为准。如出现持续困扰或伤害自己的念头，请立即拨打全国心理援助热线 12356，或前往就近医院。',
      '重要提示'
    )
  } else if (singleDim) {
    // 单维度测试（心理年龄/大脑年龄等）：用结论描述 + 温和成长提示，不做加分项/短板对立
    const [d, meta] = entries[0] || ['', { pct: 50 } as any]
    b.text(
      `${typeResult?.desc || dimCopy(d, meta.pct)}\n这更像是你当下的一个状态快照，而非固定标签——随心境和阶段自然流动就好。`,
      '结果解读'
    )
  } else {
    const pros = entries.slice(0, 2).map(([d]) => dimZh(d)).join('、')
    const low = entries[entries.length - 1]
    const advice = low ? dimAdvice(low[0]) : '保持觉察，接纳完整的自己。'
    b.text(
      `你的加分项：${pros || '独特的个性'}——这是你身上最容易被记住的光。\n` +
        `${low ? `可以留心的地方是「${dimZh(low[0])}」：${advice}` : `成长小建议：${advice}`}`,
      '优势 & 成长建议'
    )
  }

  // 适配职业 / 关系 / 最佳匹配
  if (mc) {
    b.chips(mc.careers, '适配方向')
    b.text(mc.loveStyle, '关系里的你')
    b.matches(
      mc.bestMatches.map((t) => ({ type: t, name: MBTI_MATCH_NAME[t] || t })),
      '谁和你最配'
    )
  } else if (tc) {
    const t = tc as TypeContent
    if (t.careers && t.careers.length) b.chips(t.careers, '适配方向')
    if (t.relationship) b.text(t.relationship, '关系倾向')
    if (t.bestMatches && t.bestMatches.length) b.matches(t.bestMatches, '谁和你最配')
  }

  // 科学量表可信度声明（big5）
  if (quiz.code === 'big5') {
    b.text(
      '本结果为原始得分而非人群百分位；开放性、尽责性、外向性、宜人性、神经质五个维度彼此独立。其中神经质得分越低，通常意味着情绪越稳定；其余四个维度没有高低优劣之分。测评结果会随状态与阶段自然波动。',
      '关于这份结果'
    )
  }

  // 分数解读教育块（科学量表；MBTI/临床已有专属说明，不重复）
  if (isScience(quiz) && quiz.code !== 'mbti16' && MODULE_BY_CODE.get(quiz.code)?.mapping !== 'clinical') {
    b.text(SCORE_LITERACY, '如何理解你的分数')
  }

  // 理论依据 / 心理学小课堂（科学→专业出处；趣味→honest 科普）
  const psychNote = buildPsychNote(quiz, entries, typeResult)
  if (psychNote) b.text(psychNote.content, psychNote.title)

  // 免责声明（合规）
  b.text(
    '本测试仅供自我探索与娱乐参考，不构成医疗、心理诊断建议。如需专业心理帮助，请拨打全国心理援助热线 12356。',
    '温馨提示'
  )
  return b.build()
}
// __APPEND_HELPERS__
/** 指数型报告：大字百分比 + 金句 + 调侃解读（复用 hero/tagline/text 块，前端零改动） */
function buildIndexReport(quizCode: string, typeResult: Record<string, any> | null) {
  const b = new ReportBuilder()
  const pct = Number(typeResult?.index ?? 0)
  const name = String(typeResult?.indexName || '指数')
  const bandLabel = String(typeResult?.bandLabel || '')
  const catchphrase = String(typeResult?.catch || '')
  const desc = String(typeResult?.desc || '')
  b.hero(`${pct}%`, `${name}${bandLabel ? ' · ' + bandLabel : ''}`)
  if (catchphrase) b.tagline(catchphrase)
  if (desc) b.text(desc, '结果解读')
  const idxAlmanac = buildFunAlmanac(`${name}|${typeResult?.type || ''}|${pct}`, bandLabel || name)
  b.text(buildRoast(`${name}|${typeResult?.type || ''}`, bandLabel || name), '网友锐评 💬')
  b.text(idxAlmanac.content, idxAlmanac.title)
  b.text(funPsychContent('index', '', name, MODULE_BY_CODE.get(quizCode)?.psychNote), '心理学小课堂 📚')
  b.share(buildShareHook(`${name}|${typeResult?.type || ''}|${pct}`, bandLabel || name))
  b.text('本测试纯属趣味，仅供娱乐，别当真～', '温馨提示')
  return b.build()
}

/** 组合结局型报告：结局名 + 稀有度（隐藏才显） + 身份解读 + 解锁进度（复用 hero/tagline/text） */
function buildComboReport(quizCode: string, typeResult: Record<string, any> | null) {
  const b = new ReportBuilder()
  const label = String(typeResult?.label || '江湖过客')
  const hidden = !!typeResult?.hidden
  const rarity = Number(typeResult?.rarity ?? 0)
  const total = Number(typeResult?.endingsTotal ?? 0)
  const desc = String(typeResult?.desc || '')
  const catchphrase = String(typeResult?.catch || '')
  b.hero(label, hidden ? `隐藏结局 · 稀有度 ${rarity}%` : '你的江湖身份')
  if (catchphrase) b.tagline(catchphrase)
  if (desc) b.text(desc, '身份解读')
  const tail = hidden
    ? `你触发了稀有的隐藏结局！江湖共有 ${total} 种身份，把这个"欧气"甩给朋友炫耀一下 😎`
    : `江湖共有 ${total} 种身份，你解锁了此一个——换一种活法，说不定能触发隐藏结局 👀`
  b.text(tail, '解锁进度')
  // 成就徽章
  const cLabel = cleanLabel(label)
  if (cLabel) b.chips([`「${cLabel}」认证`, hidden ? '隐藏结局猎人' : '江湖初出茅庐', '欧气加持'], '成就徽章 🏅')
  // 本命 CP / 相爱相杀（结局字典 ≥3 时）
  const cp = buildCP(MODULE_BY_CODE.get(quizCode)?.types, String(typeResult?.type || ''))
  if (cp) {
    b.versus(
      [{ name: cp.best, desc: cp.bestReason }],
      [{ name: cp.clash, desc: cp.clashReason }],
      '💞 本命 CP',
      '⚡ 相爱相杀'
    )
  }
  // 网友锐评
  b.text(buildRoast(`combo|${typeResult?.type || ''}|${label}`, label), '网友锐评 💬')
  const comboAlmanac = buildFunAlmanac(`combo|${typeResult?.type || ''}|${label}`, label)
  b.text(comboAlmanac.content, comboAlmanac.title)
  b.text(funPsychContent('combo', '几个性格维度', '', MODULE_BY_CODE.get(quizCode)?.psychNote), '心理学小课堂 📚')
  b.share(buildShareHook(`combo|${typeResult?.type || ''}|${label}`, label))
  b.text('本测试纯属趣味，仅供娱乐，别当真～', '温馨提示')
  return b.build()
}


/** 核心速览：3 条高浓度画像（最鲜明/签名天赋/成长边界）。临床/信息不足返回 null */
function buildInsights(
  quiz: Quiz,
  entries: Entry[],
  typeResult: Record<string, any> | null,
  tc: { strengths?: Array<{ name: string; desc: string }>; weaknesses?: Array<{ name: string; desc: string }>; characteristics?: string[] } | null
): Array<{ kind: string; label: string; head: string; desc: string }> | null {
  if (MODULE_BY_CODE.get(quiz.code)?.mapping === 'clinical') return null
  if (entries.length < 2 && !tc) return null

  const items: Array<{ kind: string; label: string; head: string; desc: string }> = []

  // 1. 最鲜明：有类型名用类型名，否则用最高维度
  if (entries.length) {
    const [topDim, top] = entries[0]
    if (typeResult?.label) {
      items.push({
        kind: 'peak',
        label: '最鲜明',
        head: String(typeResult.label),
        desc: tc?.characteristics?.[0] || stripDimPrefix(topDim, dimCopy(topDim, top.pct))
      })
    } else {
      items.push({
        kind: 'peak',
        label: '最鲜明',
        head: `${dimZh(topDim)} · ${prominenceWord(top.pct)}`,
        desc: stripDimPrefix(topDim, dimCopy(topDim, top.pct))
      })
    }
  }

  // 2. 签名天赋：类型富内容优先；否则用次高维度（避免与最鲜明重复），只有 2 维时略过
  if (tc?.strengths?.[0]) {
    items.push({ kind: 'gift', label: '签名天赋', head: tc.strengths[0].name, desc: tc.strengths[0].desc })
  } else if (entries.length >= 3) {
    const [d2, e2] = entries[1]
    items.push({ kind: 'gift', label: '签名天赋', head: dimZh(d2), desc: stripDimPrefix(d2, dimCopy(d2, e2.pct)) })
  }

  // 3. 成长边界：类型富内容优先；否则用最低维度（成长向措辞）
  if (tc?.weaknesses?.[0]) {
    items.push({ kind: 'growth', label: '成长边界', head: tc.weaknesses[0].name, desc: tc.weaknesses[0].desc })
  } else if (entries.length >= 2) {
    const [lowDim] = entries[entries.length - 1]
    items.push({ kind: 'growth', label: '成长边界', head: `留意「${dimZh(lowDim)}」`, desc: dimAdvice(lowDim) })
  }

  return items.length >= 2 ? items : null
}
/** 冷读语料池（巴纳姆式双面陈述：专业、双面、略扎心，普适共鸣） */
const COLD_READ_POOL = [
  '你外表看起来云淡风轻，内心却住着一个对自己要求极高的完美主义者——很多纠结，你从不轻易说出口。',
  '你渴望被真正看见，却又习惯把最柔软的部分收起来，只留给极少数人。',
  '别人以为你想得开，其实你只是消化情绪比谁都快；夜深人静时，你比自己承认的更敏感。',
  '你看似合群，但真正让你回血的是独处——热闹是你的技能，安静才是你的电源。',
  '你嘴上说"随便都行"，心里其实早有答案，只是不想在小事上和人起冲突。',
  '你能原谅几乎所有人，唯独很难原谅那个"没做到最好"的自己。',
  '你比外表看起来更有主见，只是把"不争"过成了一种体面。',
  '你害怕让别人失望，于是常常先委屈了自己——这份懂事，很少有人真正心疼过。',
  '你既想要稳稳的安全感，又忍不住向往未知的新鲜——这种矛盾，恰恰是你耐看的地方。',
  '你不缺机会，缺的只是一个让你愿意"认真一次"的理由。'
]

/** 维度冷读库：大五 5 维（high/low）+ MBTI 8 极（high）；命中你的最高/最低维度更贴合 */
const DIM_COLD_READ: Record<string, { high: string; low: string }> = {
  openness: { high: '你脑子里总有下一个念头在冒泡，"安分守己"对你才是最难的修行。', low: '你偏爱经得起验证的东西——别人眼里的"稳"，其实是你精挑细选后的笃定。' },
  conscientiousness: { high: '你把"靠谱"活成了本能，代价是很难对自己说一句"这样就够了"。', low: '你讨厌被计划绑住，看似随性，其实你更信临场的直觉。' },
  extraversion: { high: '你在人群里像充了电，却很少有人知道，热闹散场后你也会突然空落落。', low: '你不是高冷，只是把有限的社交额度，留给了真正重要的人。' },
  agreeableness: { high: '你太会照顾别人的情绪，以至于常常最后一个才照顾自己。', low: '你不爱绕弯子——那些嫌你"直"的人，其实最信得过你。' },
  neuroticism: { high: '你的情绪雷达比别人灵敏，能接住最细微的信号，也更容易被它们淹没。', low: '你像定海神针，别人慌时你还在；偶尔，你也希望有人问一句"你还好吗"。' },
  E: { high: '独处能让你安静，人群才让你发光——你需要观众，哪怕嘴上不承认。', low: '' },
  I: { high: '你的世界很丰富，只是大多发生在脑子里，不轻易对外直播。', low: '' },
  S: { high: '你相信眼见为实，脚踏实地是你的安全感来源。', low: '' },
  N: { high: '你总忍不住想"如果……会怎样"，当下对你永远不够辽阔。', low: '' },
  T: { high: '你习惯先讲道理再谈感受，但那不代表你没有一颗会疼的心。', low: '' },
  F: { high: '你用感受丈量世界，别人的情绪你总能第一时间接住。', low: '' },
  J: { high: '你需要确定感，计划被打乱时那点烦躁，只有你自己懂。', low: '' },
  P: { high: '你享受"再看看"的自由，deadline 前的爆发力是你的隐藏技能。', low: '' }
}

/** 命中某维度的冷读句（pct≥50 取 high，否则 low）；无库或空句返回 '' */
function keyedCold(code: string, pct: number): string {
  const e = DIM_COLD_READ[code]
  if (!e) return ''
  return pct >= 50 ? e.high : e.low
}

/** 冷读式「深层侧写」：优先命中最高/最低维度，再用通用池补齐；分析师口吻 + 趣味钩子（纯叙事） */
function buildColdRead(entries: Entry[], typeResult: Record<string, any> | null): { title: string; content: string } {
  const seed = entries.reduce((a, [, v]) => a + Math.round(v.pct || 0), 0) + String(typeResult?.type || '').length
  const lines: string[] = []
  const pushUniq = (s: string) => {
    if (s && !lines.includes(s)) lines.push(s)
  }
  // 1. 维度命中：最高维度 + 最低维度
  if (entries.length) {
    const [td, tv] = entries[0]
    pushUniq(keyedCold(td, tv.pct))
    const [ld, lv] = entries[entries.length - 1]
    pushUniq(keyedCold(ld, lv.pct))
  }
  // 2. 通用池确定性补齐到 3 条
  let s = Math.abs(seed) % COLD_READ_POOL.length
  let guard = 0
  while (lines.length < 3 && guard < COLD_READ_POOL.length) {
    pushUniq(COLD_READ_POOL[s])
    s = (s + 3) % COLD_READ_POOL.length
    guard++
  }
  const label = typeResult?.label
    ? `别人认识的是「${typeResult.label}」，但一份测试装不下完整的你。`
    : '标签只是入口，真正的你藏在细节里。'
  const lead = `${label}综合你的作答，有几处"反差"想说给你听：`
  const body = lines.slice(0, 3).map((x) => `· ${x}`).join('\n')
  return { title: '深层侧写 · 冷读时刻', content: `${lead}\n${body}\n——怎么样，是不是有那么一两句，像被说中了？😏` }
}

/** 趣味运势彩蛋文案池（玩梗、通用，任意结果都能取到） */
const FUN_YI = [
  '大胆表白', '光明正大摸鱼', '请客吃饭', '早睡一次', '冲动消费', '联系老朋友',
  '换个新发型', '按下那个发送键', '独处充电', '主动搭讪', '复盘一下人生', '躺平半天',
  '立个新 flag', '清空购物车', '对着镜子夸自己'
]
const FUN_JI = [
  'emo', '熬夜刷手机', '消息秒回', '跟杠精辩论', '答应不想去的局', '反复纠结',
  '翻旧账', '空腹做决定', '假装合群', '硬撑', '报复性熬夜', '已读乱回',
  '过度思考', '当舔狗', '内耗到凌晨'
]
const FUN_LUCKY = [
  '一杯冰美式', '楼下那只猫', '午后的阳光', '一首循环的老歌', '神隐半天',
  '和懂你的人唠嗑', '一顿火锅', '说走就走的散步', '一场好觉', '奶茶三分糖'
]
const FUN_EMOJI = ['✨', '🔥', '🌈', '🍀', '🌙', '⚡', '🫧', '🎈']

/** 稳定字符串哈希（无随机、无 Date，可复现） */
function hashStr(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

/**
 * 趣味运势彩蛋：宜/忌/幸运物/能量 emoji + 分享钩子。
 * 由 seed 字符串哈希确定性选取，同结果每次一致；仅用于趣味类测试。
 */
function buildFunAlmanac(seed: string, keyword?: string): { title: string; content: string } {
  const h = hashStr(seed || 'fun')
  const pick = (arr: string[], salt: number) => arr[(h + salt * 7) % arr.length]
  const pick2 = (arr: string[], salt: number) => {
    const a = arr[(h + salt) % arr.length]
    let b = arr[(h + salt + 5) % arr.length]
    if (b === a) b = arr[(h + salt + 6) % arr.length]
    return [a, b]
  }
  const [yiA, yiB] = pick2(FUN_YI, 1)
  const [jiA, jiB] = pick2(FUN_JI, 2)
  const lucky = pick(FUN_LUCKY, 3)
  const emoji = pick(FUN_EMOJI, 4)
  const kw = keyword || '今天的你'
  const content =
    `🔮 本命关键词：${kw}\n` +
    `✅ 宜：${yiA} / ${yiB}\n` +
    `🚫 忌：${jiA} / ${jiB}\n` +
    `🍀 幸运充电：${lucky}\n` +
    `${emoji} 人格能量：${emoji.repeat(3)} 拉满\n` +
    `📸 截图甩给朋友，看看你俩谁更离谱～`
  return { title: '人格锐评 · 趣味运势 🔮', content }
}

/** 去掉标签里的 emoji 与多余空格，取干净的中文/英文名 */
function cleanLabel(label?: string): string {
  return String(label || '')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const BADGE_POOL = [
  '人间清醒认证', '反内耗冠军', '气氛组组长', '嘴硬心软协会', '摸鱼段位·王者',
  '社交低电量选手', '浪漫主义残党', '行走的表情包', '人间理中客', '快乐星球常驻民',
  '拖延症荣誉会员', '细节控本控', '嘴替本替', '在线整活艺术家', '钝感力天选之子',
  '精神小太阳', '深夜 emo 常驻', '松弛感代言人', '细糠鉴赏家', '人间自走 CPU',
  '发疯文学传人', '嘴强王者', 'momo 隐身大师', '显眼包预备役', '口是心非十级学者'
]

/** 成就徽章：最高/最低维 + 类型 + 通用徽章池（哈希补齐，去重） */
function buildBadges(entries: Entry[], typeResult: Record<string, any> | null): string[] {
  const badges: string[] = []
  const push = (s: string) => { if (s && !badges.includes(s)) badges.push(s) }
  if (entries.length) {
    const [td, tv] = entries[0]
    push(`${dimZh(td)}·满级选手`)
    if (entries.length > 1) {
      const [ld] = entries[entries.length - 1]
      push(`${dimZh(ld)}·绝缘体`)
    }
    // 哈希池补齐
    const h = hashStr(entries.map((e) => e[0]).join(',') + (typeResult?.type || ''))
    let i = h % BADGE_POOL.length
    let guard = 0
    while (badges.length < 4 && guard < BADGE_POOL.length) {
      push(BADGE_POOL[i])
      i = (i + 3) % BADGE_POOL.length
      guard++
    }
  }
  const lb = cleanLabel(typeResult?.label)
  if (lb) push(`「${lb}」认证`)
  return badges.slice(0, 6)
}

const CP_LOVE = [
  '你俩一个眼神就能对上暗号', '互补到像同一个人劈成两半', '在一起就是快乐加倍',
  '天生的最佳拍档，谁也离不开谁', '相处零内耗，舒服到犯规', '像左手牵右手，默契到不用说话',
  '一个负责犯病一个负责接梗，绝配', '磁场对得上，靠近就充电'
]
const CP_CLASH = [
  '一见面就想互相翻个白眼', '三观正面对撞，谁也不服谁', '相爱相杀的宿命对手',
  '能把对方气到跳脚，却又莫名合拍', '话不投机半句多，但吵完还想找对方',
  '一个想躺一个想卷，注定天天开麦', '磁场犯冲，同框自带火花（吵架的那种）'
]

/** 本命 CP / 相爱相杀：同测试结果集里哈希取偏移，排除自身 */
function buildCP(
  typesDict: Record<string, { label: string; desc: string }> | undefined,
  typeKey: string
): { best: string; bestReason: string; clash: string; clashReason: string } | null {
  if (!typesDict) return null
  const keys = Object.keys(typesDict)
  if (keys.length < 3) return null
  const others = keys.filter((k) => k !== typeKey)
  if (others.length < 2) return null
  const h = hashStr(typeKey || keys.join(''))
  const bi = h % others.length
  let ci = (bi + Math.max(1, Math.floor(others.length / 2))) % others.length
  if (ci === bi) ci = (ci + 1) % others.length
  return {
    best: cleanLabel(typesDict[others[bi]].label),
    bestReason: CP_LOVE[h % CP_LOVE.length],
    clash: cleanLabel(typesDict[others[ci]].label),
    clashReason: CP_CLASH[(h + 2) % CP_CLASH.length]
  }
}

/** 游戏属性面板：维度 → 属性条 + 综合战力 */
function buildRpgPanel(entries: Entry[]): { items: Array<{ label: string; value: number }>; power: number } | null {
  if (entries.length < 2) return null
  const items = entries.map(([k, v]) => ({ label: dimZh(k), value: v.pct }))
  const avg = items.reduce((a, x) => a + x.value, 0) / items.length
  const power = Math.round(avg * 99)
  return { items, power }
}

const ROAST_POOL = [
  '上辈子一定是「{X}」成精', '主打一个「{X}」的美', '建议直接申请「{X}」非遗认证',
  '这波「{X}」，很难不爱', '行走的「{X}」本体', '人狠话不多，「{X}」天花板',
  '把「{X}」刻进了 DNA 里', '「{X}」界的显眼包', '论「{X}」，我只服你',
  '「{X}」这块，你拿捏得死死的', '「{X}」浓度超标，建议稀释', '查无此人，只有「{X}」',
  '「{X}」是刻在骨子里的，装都装不来', '不是针对谁，在座各位都没你「{X}」'
]

/** 网友锐评：玩梗模板池套类型标签（确定性） */
function buildRoast(seed: string, label?: string): string {
  const kw = cleanLabel(label) || '这一款'
  const t = ROAST_POOL[hashStr(seed || kw) % ROAST_POOL.length]
  return `💬 “${t.replace('{X}', kw)}” —— 来自朋友们的一致锐评`
}

const SHARE_HOOK_POOL = [
  '「{X}」本人，不服来测 👀',
  '测出来我居然是「{X}」…你是哪一款？',
  '听说只有少数人能测到「{X}」',
  '「{X}」已上线，敢不敢对一下？',
  '我「{X}」实锤了，速来围观 😎',
  '就离谱，我是「{X}」'
]

/** 分享金句：印在海报/分享标题的一句钩子（确定性，短） */
function buildShareHook(seed: string, label?: string): string {
  const kw = cleanLabel(label) || '这一款'
  const t = SHARE_HOOK_POOL[hashStr('hook|' + (seed || kw)) % SHARE_HOOK_POOL.length]
  return t.replace('{X}', kw)
}


/** 科学/临床量表：理论依据通用兜底文案 */
const SCIENCE_NOTE_FALLBACK =
  '本测评遵循心理测量学的自评思路：把你的作答按维度汇总，再置于本量表的相对刻度上呈现。' +
  '它反映的是你在本量表内的相对位置，而非人群百分位或临床诊断；结果也会随状态与情境自然波动，宜作自我了解的参考。'

/** 趣味测试的「心理学小课堂」内容（含娱乐尾注）；custom 优先，否则按 mapping 兜底 */
function funPsychContent(mapping: string | undefined, dims: string, idxName: string, custom?: string): string {
  let content = custom
  if (!content) {
    if (mapping === 'index') {
      content =
        `这类"指数"测试用的是**单维度自评**思路：把一系列情景表现累加成一个连续分数（${idxName}），` +
        '分数越高代表这一倾向越明显。它衡量的是你此刻的相对状态，会随时间与心境自然波动。'
    } else if (mapping === 'combo') {
      content =
        `这类"组合结局"测试借鉴了心理学的**多维剖面**思路：结果不是非此即彼，而是由你在多个维度（${dims}）上的` +
        '搭配共同决定，所以才会藏着隐藏结局。'
    } else {
      content =
        `这类"人格画像"测试与心理学的**特质取向**一脉相承：把你的选择拆成若干可比较的维度（${dims}），` +
        '再看整体画像最接近哪一种。它描述的是相对倾向，而不是给你贴死标签。'
    }
  }
  return `${content}\n（本测试为趣味测试，结果供自我探索与娱乐，别太当真～）`
}

/**
 * 理论依据 / 心理学小课堂：
 * 科学/临床 → 「理论依据 📖」；趣味 → 「心理学小课堂 📚」（honest，带娱乐尾注）。其它返回 null。
 */
function buildPsychNote(
  quiz: Quiz,
  entries: Entry[],
  typeResult: Record<string, any> | null
): { title: string; content: string } | null {
  const mod = MODULE_BY_CODE.get(quiz.code)
  const mapping = mod?.mapping
  const custom = mod?.psychNote
  if (isScience(quiz) || mapping === 'clinical') {
    return { title: '理论依据 📖', content: custom || SCIENCE_NOTE_FALLBACK }
  }
  if (isFunQuiz(quiz)) {
    const dims = entries.map((e) => dimZh(e[0])).slice(0, 6).join('、')
    const idxName = String(typeResult?.indexName || '该指数')
    return { title: '心理学小课堂 📚', content: funPsychContent(mapping, dims, idxName, custom) }
  }
  return null
}


/** MBTI 四维天平：由 E/I S/N T/F J/P 分数生成双极条 items（含确定性伪统计百分位） */
function buildDichotomy(scores: Scores): Array<Record<string, any>> {
  const pairs: [string, string][] = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']]
  return pairs.map(([a, c]) => {
    const pa = scores[a]?.pct
    const pc = scores[c]?.pct
    const la = pa != null ? pa : pc != null ? 100 - pc : 50
    const lp = Math.round(la)
    const rp = 100 - lp
    const domLeft = lp >= rp
    const domPct = Math.max(lp, rp)
    const domName = domLeft ? dimZh(a) : dimZh(c)
    const beat = 40 + ((domPct * 3 + (domLeft ? a : c).charCodeAt(0)) % 55)
    return {
      leftCode: a,
      leftName: dimZh(a),
      leftPct: lp,
      rightCode: c,
      rightName: dimZh(c),
      rightPct: rp,
      dominantSide: domLeft ? 'left' : 'right',
      note: `你的「${domName}」比 ${beat}% 的人更明显 · 娱乐参考`
    }
  })
}

/** 大五：基于最高维度给一段方向建议 */
function bigFiveHint(entries: Entry[]): string {
  const top = entries[0]?.[0]
  const map: Record<string, string> = {
    openness: '适合需要创意与探索的方向，记得也把点子落地。',
    conscientiousness: '适合需要规划与执行的角色，注意给自己留点弹性。',
    extraversion: '适合与人打交道、需要表达与协作的场景，别忘了留独处时间。',
    agreeableness: '适合重视协作与关系的环境，也要学会为自己发声。',
    neuroticism: '你的情绪信号比多数人更强烈，这既是敏感的觉察力，也需要给情绪留出口——规律作息与稳定的倾诉渠道会明显帮到你。'
  }
  return map[top] || '发挥优势维度，同时留意最弱维度的平衡。'
}

/** 大五场景解读：按域分数组合生成可操作段落 */
function lv(p: number): 'H' | 'M' | 'L' {
  return p >= 66 ? 'H' : p >= 34 ? 'M' : 'L'
}
// __APPEND_HELPERS_2__
function buildBig5Scenarios(scores: Scores): { title: string; content: string }[] {
  const O = scores.openness?.pct ?? 50
  const C = scores.conscientiousness?.pct ?? 50
  const E = scores.extraversion?.pct ?? 50
  const A = scores.agreeableness?.pct ?? 50
  const N = scores.neuroticism?.pct ?? 50
  const out: { title: string; content: string }[] = []
  out.push({
    title: '工作方式',
    content:
      (lv(C) === 'H' ? '你做事有规划、交付靠谱，是团队里能托付的人；' : lv(C) === 'L' ? '你灵活随性、不爱被流程绑住，记得给关键节点留缓冲；' : '你能张弛有度，大事上心、小事随缘；') +
      (lv(O) === 'H' ? '又乐于尝新，适合需要创意与探索的事——别忘了把点子落地。' : lv(O) === 'L' ? '偏好熟悉、可复用的方法，稳扎稳打是你的优势。' : '在守成与创新之间比较平衡。')
  })
  out.push({
    title: '人际相处',
    content:
      (lv(E) === 'H' ? '你自来熟、能带动气氛，社交是你的充电方式；' : lv(E) === 'L' ? '你慢热、更享受小圈子与独处，深度胜过热闹；' : '你能社交也能独处，看心情切换；') +
      (lv(A) === 'H' ? '待人温暖体贴、容易被信任，但也要学会为自己发声。' : lv(A) === 'L' ? '直来直去、不爱刻意讨好，表达时先接住对方情绪会更顺。' : '对人有分寸、亲疏有别。')
  })
  out.push({
    title: '压力与情绪',
    content:
      lv(N) === 'H'
        ? '你感受细腻、共情力强，但情绪起伏也更明显，更容易内耗——给情绪一个出口（运动/倾诉/记录）会帮到你。'
        : lv(N) === 'L'
          ? '你情绪底盘稳、扛得住事，高压场合能保持冷静，是队伍的定心丸。'
          : '你多数时候情绪平稳，偶有波动很正常，留意及时自我觉察。'
  })
  // 神经质为反向效价维度：分数越高越需要留心；其余维度分数越低越需要留心
  const attention = [
    { d: 'openness', v: 100 - O },
    { d: 'conscientiousness', v: 100 - C },
    { d: 'extraversion', v: 100 - E },
    { d: 'agreeableness', v: 100 - A },
    { d: 'neuroticism', v: N }
  ].sort((a, b) => b.v - a.v)[0]
  const adviceMap: Record<string, string> = {
    openness: '偶尔跳出熟悉区，试一件没做过的小事，给灵感留条缝。',
    conscientiousness: '给目标拆一个"今天就能做完"的小步，用完成感养自律。',
    extraversion: '主动约一次小范围见面，社交像肌肉，练练就顺了。',
    agreeableness: '表达前先接住对方情绪一句，关系会顺很多。',
    neuroticism: '情绪上头时先离场 3 分钟，给自己一个缓冲再回应。'
  }
  out.push({ title: '成长提醒', content: `你相对可以留心的是「${dimZh(attention.d)}」：${adviceMap[attention.d]}` })
  return out
}
// __APPEND_HELPERS_3__

/** big5 五维派生人格昵称 + 一句话人设 */
function buildBig5Persona(scores: Scores): { nickname: string; tagline: string } {
  const dims = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism']
  const arr = dims.map((d) => ({ d, pct: scores[d]?.pct ?? 50 })).sort((a, b) => b.pct - a.pct)
  const spread = arr[0].pct - arr[arr.length - 1].pct
  if (spread < 12) return { nickname: '均衡型多面手', tagline: '我没有偏科，各方面都想要一点。' }
  const NOUN: Record<string, string> = {
    openness: '探索家', conscientiousness: '实干家', extraversion: '社交家', agreeableness: '暖心人', neuroticism: '感受者'
  }
  const PREFIX: Record<string, string> = {
    openness: '脑洞', conscientiousness: '靠谱', extraversion: '热力', agreeableness: '温柔', neuroticism: '细腻'
  }
  const TAGLINE: Record<string, string> = {
    openness: '新鲜事物面前，我永远第一个举手。',
    conscientiousness: '交给我，你就放心去睡吧。',
    extraversion: '哪里有人群，哪里就有我的电量。',
    agreeableness: '先接住你的情绪，再谈道理。',
    neuroticism: '我感受得比别人更深，也更容易被触动。'
  }
  const top = arr[0].d
  const second = arr[1].d
  return { nickname: PREFIX[second] + NOUN[top], tagline: TAGLINE[top] }
}

/** 主+次混合人设：主导与次高维度接近（差≤15）时，拼接一段"混合型"描述 */
function buildBlendPersona(entries: Entry[], typeResult: Record<string, any> | null): string | null {
  if (entries.length < 2) return null
  const [d1, s1] = entries[0]
  const [d2, s2] = entries[1]
  if (s1.pct - s2.pct > 15) return null // 主导明显则不算混合
  const mainLabel = (typeResult?.label as string) || dimZh(d1)
  const subLabel = dimZh(d2)
  const mainDesc = stripDimPrefix(d1, dimCopy(d1, s1.pct))
  const subWord = stripDimPrefix(d2, dimCopy(d2, s2.pct))
  return `你并非单一类型，而是「${mainLabel}」为主、又带着「${subLabel}」底色的混合型：${mainDesc}；与此同时，你身上还有${subWord}的一面。这种主次交织让你比"标准款"更立体，也更难被一句话定义。`
}
// __APPEND_HELPERS_4__

/** big5 五维派生 优势 / 成长边界（高维→天赋，低维→边界） */
function buildBig5Versus(scores: Scores): {
  strengths: Array<{ name: string; desc: string }>
  weaknesses: Array<{ name: string; desc: string }>
} {
  const dims = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism']
  // 神经质为反向效价维度：判定天赋/边界时按 100-pct 折算，STR/WEAK 文案本身已按正确语义书写
  const REVERSED_VALENCE = new Set(['neuroticism'])
  const arr = dims.map((d) => {
    const pct = scores[d]?.pct ?? 50
    return { d, pct, adj: REVERSED_VALENCE.has(d) ? 100 - pct : pct }
  })
  const STR: Record<string, { name: string; desc: string }> = {
    openness: { name: '开放创新', desc: '点子多、爱尝鲜，总能带来新视角。' },
    conscientiousness: { name: '自律靠谱', desc: '说到做到，把事情安排得井井有条。' },
    extraversion: { name: '热情外向', desc: '自带社交能量，能快速带动气氛。' },
    agreeableness: { name: '共情暖心', desc: '善于体察他人，容易获得信任。' },
    neuroticism: { name: '情绪稳定', desc: '扛得住压力，是团队的定心丸。' }
  }
  const WEAK: Record<string, { name: string; desc: string }> = {
    openness: { name: '偏好守成', desc: '对新变化较谨慎，偶尔错过尝鲜机会。' },
    conscientiousness: { name: '随性拖延', desc: '计划性偏弱，关键节点记得留缓冲。' },
    extraversion: { name: '慢热内敛', desc: '社交耗电，需要独处回血。' },
    agreeableness: { name: '直来直去', desc: '不爱刻意讨好，表达前可先接住对方情绪。' },
    neuroticism: { name: '容易内耗', desc: '感受细腻，情绪易被环境带动。' }
  }
  const hi = arr.filter((x) => x.adj >= 55).sort((a, b) => b.adj - a.adj).slice(0, 3)
  const lo = arr.filter((x) => x.adj < 45).sort((a, b) => a.adj - b.adj).slice(0, 3)
  const strengths = (hi.length ? hi : [[...arr].sort((a, b) => b.adj - a.adj)[0]]).map((x) => STR[x.d])
  const weaknesses = (lo.length ? lo : [[...arr].sort((a, b) => a.adj - b.adj)[0]]).map((x) => WEAK[x.d])
  return { strengths, weaknesses }
}

function buildConclusion(typeResult: Record<string, any> | null, entries: Entry[]): string {
  if (typeResult?.desc) return String(typeResult.desc)
  if (!entries.length) return '一个独一无二的你'
  const [d, { pct }] = entries[0]
  return `${dimCopy(d, pct)}——这就是此刻的你`
}

function buildChips(entries: Entry[], typeResult?: Record<string, any> | null): string[] {
  // 单维测试：从类型标签 + 描述派生 2~3 个风格词
  if (entries.length <= 1) {
    const words: string[] = []
    if (typeResult?.label) words.push(String(typeResult.label))
    const desc = String(typeResult?.desc || '')
    const brackets = desc.match(/[「『]([^」』]{1,6})[」』]/g) || []
    for (const b of brackets) words.push(b.replace(/[「」『』]/g, ''))
    for (const s of desc.split(/[、，。！,.]/).map((x) => x.trim()).filter((x) => x.length >= 2 && x.length <= 5)) {
      words.push(s)
    }
    const out = Array.from(new Set(words)).slice(0, 3)
    if (out.length) return out
    return entries.length ? [shortTag(entries[0][0])] : []
  }
  if (!entries.length) return []
  const out: string[] = []
  for (const [d, { pct }] of entries.slice(0, 2)) out.push((pct >= 66 ? '高' : '') + shortTag(d))
  const last = entries[entries.length - 1]
  if (last && entries.length >= 3 && last[1].pct <= 40) out.push('偏' + shortTag(last[0]))
  return Array.from(new Set(out)).slice(0, 5)
}

/* ============================================================
 * big5_120（IPIP-NEO-120）两级报告：5 domain × 6 facet，带常模百分位
 * ============================================================ */

/** domain 高/中/低描述（neuroticism 为反向效价：高=情绪波动大） */
export const BIG5_120_DOMAIN_SUMMARY: Record<string, { high: string; average: string; low: string }> = {
  openness: {
    high: '你对新观念、审美与想象高度开放，乐于打破常规、探索可能性。',
    average: '你在尝新与务实之间比较平衡，既能接纳新意也看重可行。',
    low: '你偏好熟悉、具体与可验证的事物，脚踏实地、少受空想干扰。'
  },
  conscientiousness: {
    high: '你自律、有条理、目标感强，是能把事情落地的人。',
    average: '你大事上心、小事随缘，能在计划与弹性之间切换。',
    low: '你灵活随性、不爱被流程束缚，记得给关键节点留出缓冲。'
  },
  extraversion: {
    high: '你热情、精力充沛，社交与人群是你的能量来源。',
    average: '你能社交也能独处，按情境与心情自由切换。',
    low: '你安静内敛、享受独处，深度交流比热闹更让你舒服。'
  },
  agreeableness: {
    high: '你信任、体贴、乐于合作，容易赢得他人信赖。',
    average: '你对人有分寸、亲疏有别，既能共情也能守住立场。',
    low: '你直率、独立、以事论事，不太会刻意迎合他人。'
  },
  neuroticism: {
    high: '你的情绪信号较为强烈、起伏明显，对压力与负面事件更敏感——给情绪留出口会很有帮助。',
    average: '你多数时候情绪平稳，压力较大时会有波动，属于常见范围。',
    low: '你情绪底盘稳、抗压能力强，在高压场合也能保持镇定。'
  }
}

/** 30 个 facet 的一句话释义（测的是什么，不含高低判断） */
export const BIG5_120_FACET_GLOSS: Record<string, string> = {
  'neuroticism.anxiety': '容易紧张、担忧的程度',
  'neuroticism.anger': '受挫时被激怒的倾向',
  'neuroticism.depression': '情绪低落、沮丧的倾向',
  'neuroticism.self_consciousness': '在他人面前的敏感与拘谨',
  'neuroticism.immoderation': '面对诱惑时的自控与克制',
  'neuroticism.vulnerability': '压力下的招架与慌乱程度',
  'extraversion.friendliness': '主动亲近他人、表达友好',
  'extraversion.gregariousness': '对热闹与群体社交的偏好',
  'extraversion.assertiveness': '主导、发声与影响他人的倾向',
  'extraversion.activity_level': '生活节奏与忙碌程度',
  'extraversion.excitement_seeking': '对刺激与新鲜体验的追求',
  'extraversion.cheerfulness': '快乐、乐观的情绪基调',
  'openness.imagination': '想象力与幻想的活跃度',
  'openness.artistic_interests': '对艺术与美的敏感与兴趣',
  'openness.emotionality': '对自身情绪的觉察与体验强度',
  'openness.adventurousness': '尝试新事物、拥抱变化的意愿',
  'openness.intellect': '对抽象、思辨议题的兴趣',
  'openness.liberalism': '对传统与权威的质疑、求变倾向',
  'agreeableness.trust': '相信他人善意的程度',
  'agreeableness.morality': '坦诚、不投机取巧的倾向',
  'agreeableness.altruism': '乐于助人、关心他人',
  'agreeableness.cooperation': '避免冲突、愿意迁就的倾向',
  'agreeableness.modesty': '谦逊、不张扬的程度',
  'agreeableness.sympathy': '对弱者与他人处境的共情',
  'conscientiousness.self_efficacy': '对自己胜任事情的信心',
  'conscientiousness.orderliness': '条理、整洁与规划性',
  'conscientiousness.dutifulness': '尽职、守信、按规矩办事',
  'conscientiousness.achievement_striving': '进取心与对成就的追求',
  'conscientiousness.self_discipline': '克服拖延、坚持到底的能力',
  'conscientiousness.cautiousness': '三思而后行的审慎程度'
}

/** 30 个 facet 的「在你身上怎么表现」情境线索（high/low 各一句，客观中立不褒贬） */
export const BIG5_120_FACET_CUE: Record<string, { high: string; low: string }> = {
  'neuroticism.anxiety': { high: '遇事容易先紧张、反复担心', low: '面对不确定也比较放得下' },
  'neuroticism.anger': { high: '被冒犯时火气上来得快', low: '不太容易被激怒、耐受高' },
  'neuroticism.depression': { high: '低落时容易陷进去、提不起劲', low: '情绪回弹快、很少久久消沉' },
  'neuroticism.self_consciousness': { high: '在人前容易在意别人的眼光', low: '被注视也不太怯场' },
  'neuroticism.immoderation': { high: '面对诱惑（吃喝/购物/刷手机）较难克制', low: '对诱惑有较强的自控' },
  'neuroticism.vulnerability': { high: '压力一大就容易慌、乱阵脚', low: '高压下依然稳得住、能应对' },
  'extraversion.friendliness': { high: '主动示好、自来熟', low: '偏被动、熟了才热络' },
  'extraversion.gregariousness': { high: '喜欢扎堆、人越多越带劲', low: '更爱小圈子或独处' },
  'extraversion.assertiveness': { high: '习惯主导、乐于发声拿主意', low: '更愿意跟随、少抢话' },
  'extraversion.activity_level': { high: '停不下来、日程排得满', low: '节奏偏慢、张弛有度' },
  'extraversion.excitement_seeking': { high: '爱刺激、追求新鲜与冒险', low: '偏好平稳、不爱冒险' },
  'extraversion.cheerfulness': { high: '情绪基调乐观、常有好心情', low: '偏冷静克制、情绪不外露' },
  'openness.imagination': { high: '脑子里总有画面和点子、容易走神想别的', low: '更关注眼前实事、不爱天马行空' },
  'openness.artistic_interests': { high: '对美与艺术很敏感、容易被打动', low: '对艺术审美兴趣一般' },
  'openness.emotionality': { high: '对自己的情绪感受细腻、体验强烈', low: '不太留意内心的细微情绪' },
  'openness.adventurousness': { high: '乐于尝新、拥抱变化', low: '偏爱熟悉、按老办法更安心' },
  'openness.intellect': { high: '爱琢磨抽象、思辨的问题', low: '更喜欢具体、实用的话题' },
  'openness.liberalism': { high: '爱质疑传统与权威、求新求变', low: '尊重既有规则与传统' },
  'agreeableness.trust': { high: '倾向相信别人的善意', low: '对人先留个心眼、不轻易全信' },
  'agreeableness.morality': { high: '坦诚直接、不爱耍心眼', low: '必要时会讲策略、留一手' },
  'agreeableness.altruism': { high: '乐于帮忙、把他人需要放前面', low: '先顾好自己再谈帮别人' },
  'agreeableness.cooperation': { high: '尽量避免冲突、愿意迁就', low: '有分歧会直接摊开、不怕碰' },
  'agreeableness.modesty': { high: '谦逊低调、不爱张扬', low: '对自己的能力大方展示' },
  'agreeableness.sympathy': { high: '容易被他人处境打动、心软', low: '看问题偏理性、不易被情绪带走' },
  'conscientiousness.self_efficacy': { high: '相信自己能把事情搞定', low: '偶尔怀疑自己是否胜任' },
  'conscientiousness.orderliness': { high: '讲条理、计划与物品都爱归置整齐', low: '不拘小节、环境偏随性' },
  'conscientiousness.dutifulness': { high: '守信守规、答应的一定做到', low: '对规则不那么较真、灵活变通' },
  'conscientiousness.achievement_striving': { high: '目标感强、不断给自己加码', low: '够用就好、不爱硬卷' },
  'conscientiousness.self_discipline': { high: '扛得住拖延、能坚持到底', low: '容易分心、需要外部推力' },
  'conscientiousness.cautiousness': { high: '三思而后行、决定前反复掂量', low: '想到就做、决定偏快' }
}

/** 把百分位（或分档）映射为 low/average/high；与常模阈值保持一致 */
function pctToLevel(pct: number): 'low' | 'average' | 'high' {
  const v = Math.trunc(pct)
  if (v < 45) return 'low'
  if (v <= 55) return 'average'
  return 'high'
}

/** 组装 5 个 domain_facets 视图；有常模用 meta 的 t/level/pct，降级用 scores 的 pct */
function buildBig5120DomainViews(scores: Scores, norm: any | null): DomainFacetsView[] {
  return DOMAIN_ORDER.map((dom) => {
    const dc = DOMAIN_CODE[dom]
    const dPct = norm ? norm.domains[dc].pct : scores[dc]?.pct ?? 50
    const dLevel = norm ? norm.domains[dc].level : pctToLevel(dPct)
    const facets: FacetView[] = FACET_NAMES[dom].map((f) => {
      const code = `${dc}.${f.key}`
      const fPct = norm ? norm.facets[code].pct : scores[code]?.pct ?? 50
      const fLevel = norm ? norm.facets[code].level : pctToLevel(fPct)
      const gloss = BIG5_120_FACET_GLOSS[code]
      const cue = BIG5_120_FACET_CUE[code]
      const desc =
        fLevel === 'average' || !cue ? gloss : `${gloss} · 在你身上${cue[fLevel]}`
      return {
        code,
        name: f.zh,
        pct: fPct,
        t: norm ? norm.facets[code].t : 0,
        level: fLevel,
        desc
      }
    })
    return {
      code: dc,
      name: dimZh(dc),
      pct: dPct,
      t: norm ? norm.domains[dc].t : 0,
      level: dLevel,
      summary: BIG5_120_DOMAIN_SUMMARY[dc][dLevel],
      facets
    }
  })
}

function buildBig5120Report(quiz: Quiz, scores: Scores, typeResult: Record<string, any> | null) {
  const b = new ReportBuilder()
  const norm = (typeResult as any)?.norm || null
  const hasNorm = !!norm

  // domain 排序（仅 5 个 domain，不含 facet）
  const domainEntries = DOMAIN_ORDER.map((d) => DOMAIN_CODE[d])
    .map((code) => ({ code, pct: (hasNorm ? norm.domains[code].pct : scores[code]?.pct) ?? 50 }))
    .sort((a, x) => x.pct - a.pct)

  // 大标签 + 一句话总览
  const persona = buildBig5Persona(scores)
  const topZh = dimZh(domainEntries[0].code)
  const lowZh = dimZh(domainEntries[domainEntries.length - 1].code)
  b.hero(
    persona.nickname,
    hasNorm
      ? `在 ${norm.label} 的参照样本中，你的「${topZh}」相对突出、「${lowZh}」相对靠后`
      : `你的「${topZh}」相对突出、「${lowZh}」相对靠后（本测内相对位置）`
  )
  const qi = QUIZ_INTRO[quiz.code]
  if (qi?.quote) b.quote(qi.quote)
  b.tagline(persona.tagline)

  // 核心速览（valence-aware：神经质反向——低分才是"资产"）
  const assetOf = (code: string, pct: number) => (code === 'neuroticism' ? 100 - pct : pct)
  const byAsset = [...domainEntries].sort((a, x) => assetOf(x.code, x.pct) - assetOf(a.code, a.pct))
  const byDistinct = [...domainEntries].sort((a, x) => Math.abs(x.pct - 50) - Math.abs(a.pct - 50))
  const giftD = byAsset[0]
  const growthD = byAsset[byAsset.length - 1]
  const peakD = byDistinct[0]
  const b120Insights: Array<{ kind: string; label: string; head: string; desc: string }> = [
    { kind: 'peak', label: '最鲜明', head: `${dimZh(peakD.code)} · ${prominenceWord(peakD.pct)}`, desc: stripDimPrefix(peakD.code, dimCopy(peakD.code, peakD.pct)) },
    { kind: 'gift', label: '签名天赋', head: dimZh(giftD.code), desc: stripDimPrefix(giftD.code, dimCopy(giftD.code, giftD.pct)) }
  ]
  if (growthD.code !== giftD.code) {
    b120Insights.push({ kind: 'growth', label: '成长边界', head: `留意「${dimZh(growthD.code)}」`, desc: stripDimPrefix(growthD.code, dimCopy(growthD.code, growthD.pct)) })
  }
  b.insights(b120Insights)
  const b120ColdEntries = domainEntries.map((e) => [e.code, { raw: 0, pct: e.pct }] as Entry)
  const b120Cold = buildColdRead(b120ColdEntries, typeResult)
  b.text(b120Cold.content, b120Cold.title)

  // 五维雷达（domain 百分位）
  b.radar(
    domainEntries.map((e) => e.code),
    Object.fromEntries(domainEntries.map((e) => [e.code, e.pct])),
    hasNorm ? '五维画像 · 人群百分位' : '五维画像 · 本测内相对位置',
    Object.fromEntries(domainEntries.map((e) => [e.code, dimZh(e.code)]))
  )

  // 参照说明（诚实口径：常模来源 + 跨语言限制 / 或降级提示）
  if (hasNorm) {
    b.text(
      `· 你的参照组：${norm.label}（按你填写的性别与年龄段自动匹配）。\n` +
        '· 百分位参照 Johnson 的 IPIP-NEO-120 常模，建立在英文作答样本上；本测中文题目为本项目翻译，跨语言等值性未经正式验证，应视为近似参照。\n' +
        '· 百分位是估计值，通常有约 ±5 的上下浮动——看大致高低与趋势即可，不必咬住某一个具体数字。\n' +
        '· 百分位表示「在该参照组中的相对位置」，不是能力高低，也不是诊断结论；五个维度彼此独立、没有优劣，分数会随状态与阶段自然波动。',
      '如何理解你的百分位'
    )
  } else {
    b.text(
      '· 由于未提供性别与年龄，本结果按量表内相对位置分档，不是人群百分位。\n' +
        '· 补充年龄与性别后重新测试，即可查看基于常模的人群百分位与 T 分。\n' +
        '· 各维度彼此独立，没有高低优劣之分；分数会随状态与阶段自然波动。',
      '如何理解你的分数'
    )
  }

  // 五个 domain 的两级明细块
  for (const view of buildBig5120DomainViews(scores, norm)) {
    b.domainFacets(view, `${view.name} · ${view.pct}${hasNorm ? '%' : ''}`)
  }

  // 免责声明（合规）
  b.text(
    '本测试仅供自我探索与娱乐参考，不构成医疗、心理诊断建议。如需专业心理帮助，请拨打全国心理援助热线 12356。',
    '温馨提示'
  )
  return b.build()
}
