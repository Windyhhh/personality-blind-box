import { extractDemographics, computeBig5120Norm, DEMO_KEY } from '../big5-120.norm-apply'
import { BIG5_120_FACETS } from '../../../../../seed/quiz-big5-120'
import { isReversed, facetCodeOf, domainOf, DOMAIN_CODE } from '../ipip-neo.layout'
import { DOMAIN_ORDER } from '../ipip-neo.norm'
import reference from './fixtures/ipip-neo-120.reference.json'

describe('extractDemographics', () => {
  it('合法性别/年龄正常解析', () => {
    expect(extractDemographics({ [DEMO_KEY]: { sex: 'F', age: 27 } })).toEqual({ sex: 'F', age: 27 })
    expect(extractDemographics({ [DEMO_KEY]: { sex: '男', age: 30 } })).toEqual({ sex: 'M', age: 30 })
    expect(extractDemographics({ [DEMO_KEY]: { sex: 1, age: 40 } })).toEqual({ sex: 'M', age: 40 })
    expect(extractDemographics({ [DEMO_KEY]: { sex: 'unknown', age: 22 } })).toEqual({ sex: 'N', age: 22 })
  })
  it('缺失 / 越界 / 非法年龄 → null（触发降级）', () => {
    expect(extractDemographics(null)).toBeNull()
    expect(extractDemographics({})).toBeNull()
    expect(extractDemographics({ [DEMO_KEY]: { sex: 'F' } })).toBeNull()
    expect(extractDemographics({ [DEMO_KEY]: { sex: 'F', age: 10 } })).toBeNull()
    expect(extractDemographics({ [DEMO_KEY]: { sex: 'F', age: 120 } })).toBeNull()
    expect(extractDemographics({ [DEMO_KEY]: { sex: 'F', age: 'abc' } })).toBeNull()
  })
})

describe('computeBig5120Norm 与参考实现一致', () => {
  const answers = reference.answers as number[]

  /** 模拟 sum_dimension 对 big5_120 的产出：facet raw + domain=Σfacet */
  function simulateDimensionScores() {
    const out: Record<string, { raw: number; pct: number }> = {}
    const domainRaw: Record<string, number> = {}
    answers.forEach((sel, i) => {
      const k = i + 1
      const v = isReversed(k) ? 6 - sel : sel
      const fc = facetCodeOf(k)
      out[fc] = { raw: (out[fc]?.raw || 0) + v, pct: 0 }
      const dc = DOMAIN_CODE[domainOf(k)]
      domainRaw[dc] = (domainRaw[dc] || 0) + v
    })
    for (const [dc, raw] of Object.entries(domainRaw)) out[dc] = { raw, pct: 0 }
    return out
  }

  for (const c of reference.cases as any[]) {
    it(`${c.sex}/${c.age}: domain 与 facet 百分位/等级匹配参考实现`, () => {
      const ds = simulateDimensionScores()
      const { scores, meta } = computeBig5120Norm(ds, { sex: c.sex, age: c.age })
      expect(meta.source).toBe('ipip-neo-120')
      expect(meta.sex).toBe(c.sex)
      for (const dom of DOMAIN_ORDER) {
        const dc = DOMAIN_CODE[dom]
        expect(Math.abs(scores[dc].pct - Math.round(c.domains[dom]))).toBeLessThanOrEqual(1)
        expect(meta.domains[dc].level).toBe(c.domainLevels[dom])
        // 逐 facet
        for (let idx = 1; idx <= 6; idx++) {
          const ref = c.facets[`${dom}${idx}`]
          const code = `${dc}.${ref.key}`
          expect(Math.abs(scores[code].pct - Math.round(ref.pct))).toBeLessThanOrEqual(1)
          expect(meta.facets[code].level).toBe(ref.level)
          expect(meta.facets[code].parent).toBe(dc)
        }
      }
    })
  }

  it('domain 与 facet 全码都出现在 scores 中（5 + 30 = 35 项）', () => {
    const ds = simulateDimensionScores()
    const { scores } = computeBig5120Norm(ds, { sex: 'M', age: 30 })
    const domainCount = DOMAIN_ORDER.length
    const facetCount = BIG5_120_FACETS.length
    // scores 至少包含 35 个大五相关键
    const keys = Object.keys(scores)
    expect(keys.filter((k) => !k.includes('.')).length).toBeGreaterThanOrEqual(domainCount)
    expect(keys.filter((k) => k.includes('.')).length).toBe(facetCount)
  })

  it('缺失 facet 原始分时按 0 计，不抛错', () => {
    const { scores, meta } = computeBig5120Norm({}, { sex: 'M', age: 30 })
    expect(Number.isFinite(scores['neuroticism'].pct)).toBe(true)
    expect(Object.keys(meta.facets)).toHaveLength(30)
  })
})
