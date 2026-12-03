import { RelationService } from '../relation.service'

// 兼容度纯算法测试：私有方法不依赖仓库，实例化后经 as any 调用
const svc: any = new RelationService({} as any, {} as any, {} as any)

const rec = (typeResult: any, dims: Record<string, number> = {}) => ({
  typeResult,
  dimensionScores: Object.fromEntries(Object.entries(dims).map(([k, v]) => [k, { raw: v, pct: v }]))
})

describe('calcMbti 配对表算法', () => {
  it('命中黄金配对 INTJ-ENFP：三维取表值，compatScore=round(avg)', () => {
    const r = svc.calcMbti(rec({ type: 'INTJ' }), rec({ type: 'ENFP' }))
    expect(r.detail.romance).toBe(92)
    expect(r.detail.friendship).toBe(88)
    expect(r.detail.workplace).toBe(90)
    expect(r.compatScore).toBe(90) // (92+88+90)/3
    expect(r.detail.model).toBe('mbti_matrix')
  })

  it('未命中配对 → DEFAULT(78/88/85) → 84', () => {
    const r = svc.calcMbti(rec({ type: 'INTJ' }), rec({ type: 'ISFP' }))
    expect(r.detail.romance).toBe(78)
    expect(r.compatScore).toBe(84)
  })

  it('typeResult 缺失 → 兜底 INTJ-INTJ(82/95/88) → 88', () => {
    const r = svc.calcMbti(rec(null), rec(null))
    expect(r.detail.typeA).toBe('INTJ')
    expect(r.compatScore).toBe(88)
  })
})

describe('calcOcean 大五算法', () => {
  const dims = { openness: 60, conscientiousness: 60, extraversion: 60, agreeableness: 60, neuroticism: 60 }

  it('五维全等 → compat=100；romance 因开放性差为 0 而=80，friendship/workplace=100', () => {
    const r = svc.calcOcean(rec(null, dims), rec(null, dims))
    expect(r.compatScore).toBe(100)
    expect(r.detail.romance).toBe(80)
    expect(r.detail.friendship).toBe(100)
    expect(r.detail.workplace).toBe(100)
    expect(r.detail.model).toBe('ocean')
  })

  it('三维结果裁剪在 0–100', () => {
    const a = { openness: 10, conscientiousness: 90, extraversion: 20, agreeableness: 80, neuroticism: 30 }
    const b = { openness: 90, conscientiousness: 10, extraversion: 80, agreeableness: 20, neuroticism: 70 }
    const r = svc.calcOcean(rec(null, a), rec(null, b))
    for (const k of ['romance', 'friendship', 'workplace']) {
      expect(r.detail[k]).toBeGreaterThanOrEqual(0)
      expect(r.detail[k]).toBeLessThanOrEqual(100)
    }
  })
})

describe('calcAgeCompat 心理年龄相近度', () => {
  it('同龄 → 100，三维取下限之上', () => {
    const r = svc.calcAgeCompat(rec(null, { psych_age: 26 }), rec(null, { psych_age: 26 }))
    expect(r.compatScore).toBe(100)
    expect(r.detail.friendship).toBe(100)
    expect(r.detail.model).toBe('age_compat')
  })

  it('差 48 → 52，且三维下限成立（60/70/65）', () => {
    const r = svc.calcAgeCompat(rec(null, { psych_age: 10 }), rec(null, { psych_age: 58 }))
    expect(r.compatScore).toBe(52)
    expect(r.detail.romance).toBe(60)
    expect(r.detail.friendship).toBe(70)
    expect(r.detail.workplace).toBe(65)
  })
})

describe('calcDefault 维度接近度', () => {
  it('维度全等 → 100', () => {
    const r = svc.calcDefault(rec(null, { a: 70, b: 40 }), rec(null, { a: 70, b: 40 }))
    expect(r.compatScore).toBe(100)
  })
  it('空维度 → 兜底 80', () => {
    const r = svc.calcDefault(rec(null, {}), rec(null, {}))
    expect(r.compatScore).toBe(80)
  })
})

describe('calcCompat 分派', () => {
  const a = rec({ type: 'INTJ' }, { openness: 50 })
  const b = rec({ type: 'ENFP' }, { openness: 50 })
  it('按 quiz.code 路由', () => {
    expect(svc.calcCompat({ code: 'mbti16' }, a, b).detail.model).toBe('mbti_matrix')
    expect(svc.calcCompat({ code: 'big5' }, a, b).detail.model).toBe('ocean')
    expect(svc.calcCompat({ code: 'psych_age' }, a, b).detail.model).toBe('age_compat')
    expect(svc.calcCompat({ code: 'soul_animal' }, a, b).detail.model).toBe('default')
  })
  it('按 compatConfig.model 路由（非 big5 也能走 ocean）', () => {
    expect(svc.calcCompat({ code: 'x', compatConfig: { model: 'ocean' } }, a, b).detail.model).toBe('ocean')
  })
})
