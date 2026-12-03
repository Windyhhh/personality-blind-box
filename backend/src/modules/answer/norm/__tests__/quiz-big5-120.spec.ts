import { BIG5_120_QUIZ, BIG5_120_FACETS, BIG5_120_DOMAINS, buildBig5120Questions } from '../../../../../seed/quiz-big5-120'
import { facetCodeOf, isReversed, REVERSED_120, DOMAIN_CODE, FACET_NAMES } from '../ipip-neo.layout'
import { DOMAIN_ORDER } from '../ipip-neo.norm'

describe('big5_120 题库结构', () => {
  const questions = BIG5_120_QUIZ.questions

  it('5 个 domain 维度、原始分 24~120', () => {
    expect(BIG5_120_DOMAINS).toHaveLength(5)
    for (const d of BIG5_120_DOMAINS) {
      expect(d.minScore).toBe(24)
      expect(d.maxScore).toBe(120)
    }
  })

  it('30 个 facet，code 为 父.子 且父维度合法', () => {
    expect(BIG5_120_FACETS).toHaveLength(30)
    const domainCodes = new Set(DOMAIN_ORDER.map((d) => DOMAIN_CODE[d]))
    for (const f of BIG5_120_FACETS) {
      expect(f.code).toMatch(/^[a-z_]+\.[a-z_]+$/)
      expect(f.code.startsWith(f.parent + '.')).toBe(true)
      expect(domainCodes.has(f.parent)).toBe(true)
    }
    expect(new Set(BIG5_120_FACETS.map((f) => f.code)).size).toBe(30)
  })

  it('每个 domain 恰好 6 个 facet', () => {
    for (const dom of DOMAIN_ORDER) {
      const kids = BIG5_120_FACETS.filter((f) => f.parent === DOMAIN_CODE[dom])
      expect(kids).toHaveLength(6)
    }
  })

  it('120 道题，全部 opinion_scale', () => {
    expect(questions).toHaveLength(120)
    expect(questions.every((q) => q.qtype === 'opinion_scale')).toBe(true)
    expect(questions.every((q) => q.options === null)).toBe(true)
  })

  it('每题 dimensionCode 与 reverse 由题号纯计算，且与 layout 一致', () => {
    questions.forEach((q, i) => {
      const k = i + 1
      expect(q.dimensionCode).toBe(facetCodeOf(k))
      expect(q.reverse).toBe(isReversed(k))
    })
  })

  it('反向题数量与 layout 清单一致（55 题）', () => {
    expect(questions.filter((q) => q.reverse)).toHaveLength(REVERSED_120.length)
    expect(REVERSED_120.length).toBe(55)
  })

  it('每个 facet 恰好挂 4 道题', () => {
    const byCode = new Map<string, number>()
    for (const q of questions) byCode.set(q.dimensionCode, (byCode.get(q.dimensionCode) || 0) + 1)
    expect(byCode.size).toBe(30)
    for (const [, n] of byCode) expect(n).toBe(4)
  })

  it('题面非空、无残留占位符', () => {
    for (const q of questions) {
      expect(q.content.length).toBeGreaterThan(0)
      expect(q.content).not.toMatch(/PLACEHOLDER|undefined/)
    }
  })

  it('config 要求人口学信息并声明 5 个 domain', () => {
    expect(BIG5_120_QUIZ.config.requireDemographics).toBe(true)
    expect(BIG5_120_QUIZ.config.dimensions).toEqual(DOMAIN_ORDER.map((d) => DOMAIN_CODE[d]))
    expect(BIG5_120_QUIZ.contentVersion).toBe(1)
  })

  it('锚点题：题 1 焦虑正向、题 9 坦诚反向、题 120 审慎反向', () => {
    expect(questions[0].dimensionCode).toBe('neuroticism.anxiety')
    expect(questions[0].reverse).toBe(false)
    expect(questions[8].dimensionCode).toBe('agreeableness.morality')
    expect(questions[8].reverse).toBe(true)
    expect(questions[119].dimensionCode).toBe('conscientiousness.cautiousness')
    expect(questions[119].reverse).toBe(true)
  })

  it('buildBig5120Questions 幂等（getter 每次返回等价结构）', () => {
    const a = buildBig5120Questions()
    const b = BIG5_120_QUIZ.questions
    expect(a.map((q) => q.dimensionCode)).toEqual(b.map((q) => q.dimensionCode))
    // facet 名称表覆盖所有 domain
    for (const dom of DOMAIN_ORDER) expect(FACET_NAMES[dom]).toHaveLength(6)
  })
})
