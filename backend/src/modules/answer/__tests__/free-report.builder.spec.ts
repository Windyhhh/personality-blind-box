import { buildFreeReport } from '../free-report.builder'
import { mapMbti16, mapPsychAge, mapClinical, mapGenericType, mapIndex, mapCombo, mapProfile } from '../type-mapping'
import { MODULE_BY_CODE } from '../dimension.dict'
import { computeBig5120Norm } from '../norm/big5-120.norm-apply'
import { isReversed, facetCodeOf, domainOf, DOMAIN_CODE } from '../norm/ipip-neo.layout'
import reference from '../norm/__tests__/fixtures/ipip-neo-120.reference.json'

const s = (raw: number, pct = raw) => ({ raw, pct })
const quiz = (code: string, config?: any) => ({ code, config }) as any

const SCI = { credibility: 'science' }

/** 报告块结构的稳定性快照：拆分后如结构/文案改变会触发快照 diff */
describe('buildFreeReport 报告结构快照', () => {
  it('mbti16：雷达 + 四维天平 + 认知功能栈 + 富内容', () => {
    const scores = {
      E: s(9, 80), I: s(3, 20),
      S: s(2, 25), N: s(8, 75),
      T: s(7, 70), F: s(4, 30),
      J: s(6, 65), P: s(5, 35)
    }
    const tr = mapMbti16(scores)
    expect(buildFreeReport(quiz('mbti16'), scores, tr)).toMatchSnapshot()
  })

  it('big5：无类型 + 优势短板 + 场景卡 + 可信度声明', () => {
    const scores = {
      openness: s(24, 80),
      conscientiousness: s(18, 60),
      extraversion: s(9, 30),
      agreeableness: s(21, 70),
      neuroticism: s(12, 40)
    }
    expect(buildFreeReport(quiz('big5', SCI), scores, null)).toMatchSnapshot()
  })

  it('big5：神经质为反向效价维度，高分应落在「成长的边界」而非「天赋」', () => {
    const scores = {
      openness: s(15, 50),
      conscientiousness: s(15, 50),
      extraversion: s(15, 50),
      agreeableness: s(15, 50),
      neuroticism: s(42, 85)
    }
    const blocks = buildFreeReport(quiz('big5', SCI), scores, null) as any[]
    const versus = blocks.find((b) => b.type === 'versus')
    const strengthNames = versus.left.items.map((i: any) => i.name)
    const weaknessNames = versus.right.items.map((i: any) => i.name)
    expect(weaknessNames).toContain('容易内耗')
    expect(strengthNames).not.toContain('情绪稳定')

    const stress = blocks.find((b) => b.title === '压力与情绪')
    expect(stress.content).toContain('情绪起伏也更明显')

    const growth = blocks.find((b) => b.title === '成长提醒')
    expect(growth.content).toContain('神经质')
  })

  it('big5：神经质低分应落在「天赋」', () => {
    const scores = {
      openness: s(15, 50),
      conscientiousness: s(15, 50),
      extraversion: s(15, 50),
      agreeableness: s(15, 50),
      neuroticism: s(12, 15)
    }
    const blocks = buildFreeReport(quiz('big5', SCI), scores, null) as any[]
    const versus = blocks.find((b) => b.type === 'versus')
    expect(versus.left.items.map((i: any) => i.name)).toContain('情绪稳定')
    expect(versus.right.items.map((i: any) => i.name)).not.toContain('容易内耗')
    expect(blocks.find((b) => b.title === '压力与情绪').content).toContain('情绪底盘稳')
  })

  it('color_persona：generic + 人格罗盘 compass', () => {
    const types = {
      red: { label: '红色 · 活力表现者', desc: '你热情开朗' },
      yellow: { label: '黄色 · 目标掌控者', desc: '你果断有魄力' },
      blue: { label: '蓝色 · 严谨分析者', desc: '你理性缜密' },
      green: { label: '绿色 · 温和稳定者', desc: '你随和包容' }
    }
    const scores = { red: s(21, 70), yellow: s(15, 50), blue: s(9, 30), green: s(6, 20) }
    const tr = mapGenericType(scores, types)
    expect(buildFreeReport(quiz('color_persona', SCI), scores, tr)).toMatchSnapshot()
  })

  it('phq9：clinical 分支 + 得分条 + 强免责', () => {
    const scores = { phq9: s(12, 44) }
    const tr = mapClinical(scores, MODULE_BY_CODE.get('phq9')?.levels)
    expect(buildFreeReport(quiz('phq9'), scores, tr)).toMatchSnapshot()
  })

  it('psych_age：单维分支', () => {
    const scores = { psych_age: s(26, 52) }
    const tr = mapPsychAge(scores)
    expect(buildFreeReport(quiz('psych_age'), scores, tr)).toMatchSnapshot()
  })
})

describe('big5_120：两级报告（常模 + 降级）', () => {
  const answers = reference.answers as number[]
  /** 模拟 sum_dimension 对 big5_120 的产出：facet raw + domain=Σfacet（pct 先置 0） */
  function simDimScores() {
    const out: Record<string, { raw: number; pct: number }> = {}
    const domRaw: Record<string, number> = {}
    answers.forEach((sel, i) => {
      const k = i + 1
      const v = isReversed(k) ? 6 - sel : sel
      const fc = facetCodeOf(k)
      out[fc] = { raw: (out[fc]?.raw || 0) + v, pct: 0 }
      const dc = DOMAIN_CODE[domainOf(k)]
      domRaw[dc] = (domRaw[dc] || 0) + v
    })
    for (const [dc, raw] of Object.entries(domRaw)) out[dc] = { raw, pct: 0 }
    return out
  }

  it('常模分支：5 个 domain_facets 块 + 参照源声明 + 无自相矛盾', () => {
    const ds = simDimScores()
    const { scores, meta } = computeBig5120Norm(ds, { sex: 'F', age: 30 })
    const blocks = buildFreeReport(quiz('big5_120', { credibility: 'science' }), scores, { norm: meta }) as any[]
    const dfBlocks = blocks.filter((b) => b.type === 'domain_facets')
    expect(dfBlocks).toHaveLength(5)
    expect(dfBlocks.every((b) => b.facets.length === 6)).toBe(true)
    // 参照说明明确来源与跨语言限制
    const refText = blocks.find((b) => b.type === 'text' && /百分位参照 Johnson/.test(b.content))
    expect(refText).toBeTruthy()
    expect(refText.content).toContain('跨语言等值性未经正式验证')
    // ④ 参照组与误差透出
    expect(refText.content).toContain('你的参照组')
    expect(refText.content).toContain(meta.label)
    expect(refText.content).toContain('±')
    // 常模分支不得出现「不是人群百分位」这类与百分位自相矛盾的措辞
    expect(blocks.some((b) => b.type === 'text' && /不是人群百分位/.test(b.content || ''))).toBe(false)
    // 有雷达、有免责
    expect(blocks.some((b) => b.type === 'radar')).toBe(true)
    expect(blocks.some((b) => b.type === 'text' && /12356/.test(b.content || ''))).toBe(true)
    expect(blocks).toMatchSnapshot()
  })

  it('facet 情境化：高/低分面 desc 含「在你身上」，中等面不含', () => {
    const ds = simDimScores()
    const { scores, meta } = computeBig5120Norm(ds, { sex: 'F', age: 30 })
    const blocks = buildFreeReport(quiz('big5_120', { credibility: 'science' }), scores, { norm: meta }) as any[]
    const allFacets = blocks.filter((b) => b.type === 'domain_facets').flatMap((b: any) => b.facets)
    const notable = allFacets.filter((f: any) => f.level !== 'average')
    const avg = allFacets.filter((f: any) => f.level === 'average')
    expect(notable.length).toBeGreaterThan(0)
    // 所有显著面都带「在你身上」情境句
    expect(notable.every((f: any) => /在你身上/.test(f.desc || ''))).toBe(true)
    // 中等面不造句
    expect(avg.every((f: any) => !/在你身上/.test(f.desc || ''))).toBe(true)
  })

  it('降级分支（无人口学）：提示补充年龄，不出现常模百分位口径', () => {
    // 降级时 scores 只有按 min/max 归一化的 pct
    const scores: Record<string, { raw: number; pct: number }> = {}
    for (const c of DOMAIN_ORDER_CODES) scores[c] = s(60, 60)
    const blocks = buildFreeReport(quiz('big5_120', { credibility: 'science' }), scores, { norm: null }) as any[]
    expect(blocks.filter((b) => b.type === 'domain_facets')).toHaveLength(5)
    const hint = blocks.find((b) => b.type === 'text' && /补充年龄与性别/.test(b.content || ''))
    expect(hint).toBeTruthy()
    expect(blocks.some((b) => b.type === 'text' && /百分位参照 Johnson/.test(b.content || ''))).toBe(false)
    expect(blocks).toMatchSnapshot()
  })
})

const DOMAIN_ORDER_CODES = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism']


describe('分数解读教育层 + 透明分档（诚实口径）', () => {
  const bigScores = {
    openness: s(24, 80),
    conscientiousness: s(18, 55),
    extraversion: s(9, 30),
    agreeableness: s(21, 70),
    neuroticism: s(12, 40)
  }
  function titles(quizObj: any, scores: any, tr: any = null): string[] {
    return buildFreeReport(quizObj, scores, tr).map((b: any) => b.title || b.type)
  }

  it('科学量表(big5)：含「如何理解你的分数」教育块 + 维度解读带分档标注', () => {
    const blocks = buildFreeReport(quiz('big5', SCI), bigScores, null)
    expect(blocks.some((b: any) => b.title === '如何理解你的分数')).toBe(true)
    const dim = blocks.find((b: any) => typeof b.title === 'string' && b.title.startsWith('维度逐条解读'))
    expect(dim).toBeTruthy()
    expect(String(dim!.title)).toContain('非人群百分位')
    expect(String(dim!.content)).toMatch(/\[(偏低|中等|偏高)\]/)
  })

  it('缺省(娱乐/无 config)：不加教育块、不加分档', () => {
    const blocks = buildFreeReport(quiz('big5'), bigScores, null)
    expect(blocks.some((b: any) => b.title === '如何理解你的分数')).toBe(false)
    const dim = blocks.find((b: any) => b.title === '维度逐条解读')
    expect(dim).toBeTruthy()
    expect(String(dim!.content)).not.toMatch(/\[(偏低|中等|偏高)\]/)
  })

  it('MBTI 与临床：不重复加教育块（已有专属说明）', () => {
    const mbtiScores = { E: s(9, 80), I: s(3, 20), S: s(2, 25), N: s(8, 75), T: s(7, 70), F: s(4, 30), J: s(6, 65), P: s(5, 35) }
    expect(titles(quiz('mbti16', SCI), mbtiScores, mapMbti16(mbtiScores))).not.toContain('如何理解你的分数')
    const phqScores = { phq9: s(12, 44) }
    expect(titles(quiz('phq9', SCI), phqScores, mapClinical(phqScores, MODULE_BY_CODE.get('phq9')?.levels))).not.toContain('如何理解你的分数')
  })
})

describe('核心速览 insights 卡', () => {
  const bigScores = {
    openness: s(24, 80),
    conscientiousness: s(18, 55),
    extraversion: s(9, 30),
    agreeableness: s(21, 70),
    neuroticism: s(12, 40)
  }

  it('多维量表：含 insights 块且 ≥2 条', () => {
    const blocks = buildFreeReport(quiz('big5', SCI), bigScores, null) as any[]
    const ins = blocks.find((b) => b.type === 'insights')
    expect(ins).toBeTruthy()
    expect(Array.isArray(ins.items)).toBe(true)
    expect(ins.items.length).toBeGreaterThanOrEqual(2)
  })

  it('临床量表：不出 insights', () => {
    const phqScores = { phq9: s(12, 44) }
    const blocks = buildFreeReport(
      quiz('phq9', SCI),
      phqScores,
      mapClinical(phqScores, MODULE_BY_CODE.get('phq9')?.levels)
    ) as any[]
    expect(blocks.some((b) => b.type === 'insights')).toBe(false)
  })
})

describe('深层侧写 · 冷读时刻', () => {
  const bigScores = {
    openness: s(24, 80),
    conscientiousness: s(18, 55),
    extraversion: s(9, 30),
    agreeableness: s(21, 70),
    neuroticism: s(12, 40)
  }

  it('含冷读块：3 条要点 + 趣味钩子', () => {
    const blocks = buildFreeReport(quiz('big5', SCI), bigScores, null) as any[]
    const cr = blocks.find((b) => b.title === '深层侧写 · 冷读时刻')
    expect(cr).toBeTruthy()
    expect((cr.content.match(/·/g) || []).length).toBe(3)
    expect(cr.content).toContain('像被说中了')
  })

  it('维度化：命中最高(开放高)与最低(外向低)维度冷读句', () => {
    // bigScores：openness 80（最高）、extraversion 30（最低）
    const blocks = buildFreeReport(quiz('big5', SCI), bigScores, null) as any[]
    const cr = blocks.find((b) => b.title === '深层侧写 · 冷读时刻')
    expect(cr.content).toContain('安分守己') // openness.high
    expect(cr.content).toContain('社交额度') // extraversion.low
  })

  it('通用趣味测试（无 keyed 维度）：回退通用池，仍 3 条', () => {
    const funScores = { wolf: s(9, 90), fox: s(3, 30), cat: s(2, 20) }
    const blocks = buildFreeReport(quiz('soul_animal'), funScores, { type: 'wolf', label: '孤狼' }) as any[]
    const cr = blocks.find((b) => b.title === '深层侧写 · 冷读时刻')
    expect(cr).toBeTruthy()
    expect((cr.content.match(/·/g) || []).length).toBe(3)
  })

  it('确定性：同一分数两次生成内容一致', () => {
    const a = buildFreeReport(quiz('big5', SCI), bigScores, null) as any[]
    const b2 = buildFreeReport(quiz('big5', SCI), bigScores, null) as any[]
    const ca = a.find((x) => x.title === '深层侧写 · 冷读时刻').content
    const cb = b2.find((x) => x.title === '深层侧写 · 冷读时刻').content
    expect(ca).toBe(cb)
  })
})

describe('指数型报告（index 分支）', () => {
  it('hero 显示大字百分比 + 结果解读 + 金句', () => {
    const scores = { banwei: s(15, 71) }
    const tr = mapIndex(
      scores,
      [{ min: 61, max: 85, key: 'heavy', label: '班味浓郁', catch: '工位是我的形状', desc: '高档解读文案' }],
      '班味浓度'
    )
    const blocks = buildFreeReport(quiz('banwei_index'), scores, tr) as any[]
    const hero = blocks.find((b) => b.type === 'hero')
    expect(hero).toBeTruthy()
    expect(hero.label).toBe('71%')
    expect(String(hero.subtitle)).toContain('班味浓度')
    expect(blocks.some((b) => b.title === '结果解读')).toBe(true)
    expect(blocks.some((b) => b.type === 'tagline')).toBe(true)
  })
})

describe('组合结局型报告（combo 分支）', () => {
  const TYPES = MODULE_BY_CODE.get('jianghu_id')?.types as Record<string, { label: string; desc: string }>
  const HIDDEN = MODULE_BY_CODE.get('jianghu_id')?.comboHidden as any[]

  it('常规结局：hero 副标题「你的江湖身份」+ 身份解读 + 解锁进度', () => {
    const scores = { xia: s(5, 62), ming: s(2, 25), mo: s(1, 12), yin: s(0, 0) }
    const tr = mapCombo(scores, TYPES, HIDDEN)
    const blocks = buildFreeReport(quiz('jianghu_id'), scores, tr) as any[]
    const hero = blocks.find((b) => b.type === 'hero')
    expect(hero).toBeTruthy()
    expect(String(hero.subtitle)).toContain('你的江湖身份')
    expect(blocks.some((b) => b.title === '身份解读')).toBe(true)
    const progress = blocks.find((b) => b.title === '解锁进度')
    expect(progress).toBeTruthy()
    expect(String(progress.content)).toContain('7 种身份')
  })

  it('隐藏结局：hero 副标题显示稀有度 + 解锁进度带炫耀话术', () => {
    const scores = { xia: s(1, 12), ming: s(0, 0), mo: s(6, 75), yin: s(1, 12) }
    const tr = mapCombo(scores, TYPES, HIDDEN)
    const blocks = buildFreeReport(quiz('jianghu_id'), scores, tr) as any[]
    const hero = blocks.find((b) => b.type === 'hero')
    expect(String(hero.subtitle)).toContain('隐藏结局')
    expect(String(hero.subtitle)).toContain('稀有度')
    const progress = blocks.find((b) => b.title === '解锁进度')
    expect(String(progress.content)).toContain('隐藏结局')
  })
})

describe('画像匹配型报告（profile 走默认多维报告）', () => {
  const TYPES = MODULE_BY_CODE.get('sbti_abstract')?.types as Record<string, { label: string; desc: string }>
  const PROTOS = MODULE_BY_CODE.get('sbti_abstract')?.prototypes as any[]

  it('抽象人格：hero 显示抽象标签 + 含雷达 + insights', () => {
    const scores = {
      bailan: s(9, 90), neihao: s(1, 10), social: s(2, 20),
      please: s(1, 10), confidence: s(1, 10), abstract: s(2, 20)
    }
    const tr = mapProfile(scores, TYPES, PROTOS)
    const blocks = buildFreeReport(quiz('sbti_abstract'), scores, tr) as any[]
    const hero = blocks.find((b) => b.type === 'hero')
    expect(hero).toBeTruthy()
    expect(String(hero.label)).toContain('吗喽')
    expect(blocks.some((b) => b.type === 'radar')).toBe(true)
    expect(blocks.some((b) => b.type === 'insights')).toBe(true)
  })
})

describe('报告趣味化 · 趣味运势彩蛋', () => {
  const funQuiz = (code: string) => ({ code, config: {}, category: 'fun' }) as any
  const scores = { wolf: s(9, 90), fox: s(3, 30), cat: s(2, 20) }
  const tr = { type: 'wolf', label: '孤狼' }

  it('趣味测试（category=fun）报告含「人格锐评 · 趣味运势 🔮」块，且带宜/忌/分享钩子', () => {
    const blocks = buildFreeReport(funQuiz('soul_animal'), scores, tr) as any[]
    const fun = blocks.find((b) => b.title === '人格锐评 · 趣味运势 🔮')
    expect(fun).toBeTruthy()
    expect(fun.content).toContain('✅ 宜：')
    expect(fun.content).toContain('🚫 忌：')
    expect(fun.content).toContain('截图甩给朋友')
  })

  it('科学量表（credibility=science）不含趣味彩蛋块', () => {
    const sciQuiz = { code: 'big5', config: { credibility: 'science' }, category: 'fun' } as any
    const bigScores = {
      openness: s(24, 80), conscientiousness: s(18, 55), extraversion: s(9, 30),
      agreeableness: s(21, 70), neuroticism: s(12, 40)
    }
    const blocks = buildFreeReport(sciQuiz, bigScores, null) as any[]
    expect(blocks.some((b) => b.title === '人格锐评 · 趣味运势 🔮')).toBe(false)
  })

  it('确定性：同一结果两次生成的趣味彩蛋内容一致', () => {
    const a = buildFreeReport(funQuiz('soul_animal'), scores, tr) as any[]
    const b2 = buildFreeReport(funQuiz('soul_animal'), scores, tr) as any[]
    const ca = a.find((x) => x.title === '人格锐评 · 趣味运势 🔮').content
    const cb = b2.find((x) => x.title === '人格锐评 · 趣味运势 🔮').content
    expect(ca).toBe(cb)
  })

  it('指数型报告也含趣味彩蛋块', () => {
    const mod = MODULE_BY_CODE.get('mood_battery')
    const iScores = { energy: s(20, 95) }
    const iTr = mapIndex(iScores, mod?.indexBands, mod?.indexName)
    const blocks = buildFreeReport(quiz('mood_battery'), iScores, iTr) as any[]
    expect(blocks.some((b) => b.title === '人格锐评 · 趣味运势 🔮')).toBe(true)
  })
})

describe('报告趣味性增强 · 徽章 / 属性面板 / 本命CP / 网友锐评', () => {
  const funQuiz = (code: string) => ({ code, config: {}, category: 'fun' }) as any
  const TYPES = MODULE_BY_CODE.get('sbti_abstract')?.types as Record<string, { label: string; desc: string }>
  const PROTOS = MODULE_BY_CODE.get('sbti_abstract')?.prototypes as any[]
  const scores = {
    bailan: s(9, 90), neihao: s(1, 10), social: s(2, 20),
    please: s(1, 10), confidence: s(1, 10), abstract: s(2, 20)
  }
  const tr = mapProfile(scores, TYPES, PROTOS)

  it('fun 多维报告：含 成就徽章 / 属性面板 / 本命CP / 网友锐评', () => {
    const blocks = buildFreeReport(funQuiz('sbti_abstract'), scores, tr) as any[]
    expect(blocks.some((b) => b.title === '成就徽章 🏅' && b.type === 'chips')).toBe(true)
    expect(blocks.some((b) => b.type === 'bar' && /属性面板 ⚔️ · 综合战力 \d+/.test(b.title || ''))).toBe(true)
    const cp = blocks.find((b) => b.type === 'versus' && b.left?.title === '💞 本命 CP')
    expect(cp).toBeTruthy()
    expect(cp.right.title).toBe('⚡ 相爱相杀')
    expect(cp.left.items[0].name.length).toBeGreaterThan(0)
    expect(blocks.some((b) => b.title === '网友锐评 💬')).toBe(true)
  })

  it('fun 多维报告含 share 分享金句块（含类型标签）；科学量表不含', () => {
    const blocks = buildFreeReport(funQuiz('sbti_abstract'), scores, tr) as any[]
    const share = blocks.find((b) => b.type === 'share')
    expect(share).toBeTruthy()
    expect(typeof share.card).toBe('string')
    expect(share.card.length).toBeGreaterThan(0)
    expect(share.card).toContain('吗喽')

    const sciQuiz = { code: 'big5', config: { credibility: 'science' }, category: 'fun' } as any
    const bigScores = {
      openness: s(24, 80), conscientiousness: s(18, 55), extraversion: s(9, 30),
      agreeableness: s(21, 70), neuroticism: s(12, 40)
    }
    expect((buildFreeReport(sciQuiz, bigScores, null) as any[]).some((b) => b.type === 'share')).toBe(false)
  })

  it('share 分享金句确定性：同结果两次一致', () => {
    const a = buildFreeReport(funQuiz('sbti_abstract'), scores, tr) as any[]
    const b2 = buildFreeReport(funQuiz('sbti_abstract'), scores, tr) as any[]
    expect(a.find((x) => x.type === 'share').card).toBe(b2.find((x) => x.type === 'share').card)
  })


  it('组合结局报告：含 本命CP + 成就徽章 + 网友锐评', () => {
    const jTypes = MODULE_BY_CODE.get('jianghu_id')?.types as any
    const jHidden = MODULE_BY_CODE.get('jianghu_id')?.comboHidden as any[]
    const jScores = { xia: s(5, 62), ming: s(2, 25), mo: s(1, 12), yin: s(0, 0) }
    const jTr = mapCombo(jScores, jTypes, jHidden)
    const blocks = buildFreeReport(quiz('jianghu_id'), jScores, jTr) as any[]
    expect(blocks.some((b) => b.type === 'versus' && b.left?.title === '💞 本命 CP')).toBe(true)
    expect(blocks.some((b) => b.title === '成就徽章 🏅')).toBe(true)
    expect(blocks.some((b) => b.title === '网友锐评 💬')).toBe(true)
  })

  it('确定性：同结果两次生成的徽章与锐评一致', () => {
    const a = buildFreeReport(funQuiz('sbti_abstract'), scores, tr) as any[]
    const b2 = buildFreeReport(funQuiz('sbti_abstract'), scores, tr) as any[]
    const badgeA = a.find((x) => x.title === '成就徽章 🏅').items.join(',')
    const badgeB = b2.find((x) => x.title === '成就徽章 🏅').items.join(',')
    const roastA = a.find((x) => x.title === '网友锐评 💬').content
    const roastB = b2.find((x) => x.title === '网友锐评 💬').content
    expect(badgeA).toBe(badgeB)
    expect(roastA).toBe(roastB)
  })
})

describe('报告专业性 · 理论依据 / 心理学小课堂', () => {
  const funQuiz = (code: string) => ({ code, config: {}, category: 'fun' }) as any

  it('科学量表（big5）含「理论依据 📖」并点明框架', () => {
    const bigScores = {
      openness: s(24, 80), conscientiousness: s(18, 55), extraversion: s(9, 30),
      agreeableness: s(21, 70), neuroticism: s(12, 40)
    }
    const blocks = buildFreeReport(quiz('big5', SCI), bigScores, null) as any[]
    const note = blocks.find((b) => b.title === '理论依据 📖')
    expect(note).toBeTruthy()
    expect(note.content).toContain('五因素')
  })

  it('临床量表（phq9）含「理论依据 📖」并标注仅筛查', () => {
    const phqScores = { phq9: s(12, 44) }
    const tr = mapClinical(phqScores, MODULE_BY_CODE.get('phq9')?.levels)
    const blocks = buildFreeReport(quiz('phq9'), phqScores, tr) as any[]
    const note = blocks.find((b) => b.title === '理论依据 📖')
    expect(note).toBeTruthy()
    expect(note.content).toContain('PHQ-9')
  })

  it('趣味测试（有专属 psychNote）含「心理学小课堂 📚」带娱乐尾注', () => {
    const TYPES = MODULE_BY_CODE.get('sbti_abstract')?.types as any
    const PROTOS = MODULE_BY_CODE.get('sbti_abstract')?.prototypes as any[]
    const sc = { bailan: s(9, 90), neihao: s(1, 10), social: s(2, 20), please: s(1, 10), confidence: s(1, 10), abstract: s(2, 20) }
    const tr = mapProfile(sc, TYPES, PROTOS)
    const blocks = buildFreeReport(funQuiz('sbti_abstract'), sc, tr) as any[]
    const note = blocks.find((b) => b.title === '心理学小课堂 📚')
    expect(note).toBeTruthy()
    expect(note.content).toContain('别太当真')
  })

  it('趣味测试（无专属 psychNote）走通用兜底也出「心理学小课堂 📚」', () => {
    const blocks = buildFreeReport(funQuiz('soul_animal'), { wolf: s(9, 90), fox: s(3, 30), cat: s(2, 20) }, { type: 'wolf', label: '孤狼' }) as any[]
    const note = blocks.find((b) => b.title === '心理学小课堂 📚')
    expect(note).toBeTruthy()
    expect(note.content).toContain('特质取向')
  })

  it('科学量表不出「心理学小课堂 📚」；趣味测试不出「理论依据 📖」', () => {
    const bigScores = {
      openness: s(24, 80), conscientiousness: s(18, 55), extraversion: s(9, 30),
      agreeableness: s(21, 70), neuroticism: s(12, 40)
    }
    const sci = buildFreeReport(quiz('big5', SCI), bigScores, null) as any[]
    expect(sci.some((b) => b.title === '心理学小课堂 📚')).toBe(false)
    const fun = buildFreeReport(funQuiz('soul_animal'), { wolf: s(9, 90), fox: s(3, 30) }, { type: 'wolf', label: '孤狼' }) as any[]
    expect(fun.some((b) => b.title === '理论依据 📖')).toBe(false)
  })
})



