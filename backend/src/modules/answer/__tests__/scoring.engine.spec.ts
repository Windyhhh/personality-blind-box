import { SumDimensionStrategy, PercentileStrategy, ScoringEngine } from '../scoring.engine'

/** 构造「题目+选项」的最小结构（仅用到 id/isSensitive/scores） */
function q(id: number, options: Array<{ id: number; scores?: Record<string, number> }>, isSensitive = false): any {
  return { question: { id, isSensitive }, options }
}

describe('SumDimensionStrategy 维度求和', () => {
  const strat = new SumDimensionStrategy()

  it('按选项 scores 累加到维度（跨题累加）', () => {
    const qws = [
      q(1, [{ id: 11, scores: { openness: 3 } }, { id: 12, scores: { openness: 1 } }]),
      q(2, [{ id: 21, scores: { openness: 2, extraversion: 1 } }])
    ]
    const answers = { '1': { optionIds: [11] }, '2': { optionIds: [21] } }
    const r = strat.score(answers, qws)
    expect(r.dimensionScores.openness.raw).toBe(5) // 3 + 2
    expect(r.dimensionScores.extraversion.raw).toBe(1)
    expect(r.riskFlag).toBe(0)
  })

  it('单题多 optionIds 同时累加', () => {
    const qws = [q(1, [{ id: 11, scores: { a: 2 } }, { id: 12, scores: { a: 3, b: 1 } }])]
    const r = strat.score({ '1': { optionIds: [11, 12] } }, qws)
    expect(r.dimensionScores.a.raw).toBe(5)
    expect(r.dimensionScores.b.raw).toBe(1)
  })

  it('未作答的题、无 scores 的选项都跳过', () => {
    const qws = [
      q(1, [{ id: 11, scores: { a: 2 } }]),
      q(2, [{ id: 21 }]) // 无 scores
    ]
    const r = strat.score({ '2': { optionIds: [21] } }, qws) // 只答了第 2 题
    expect(r.dimensionScores.a).toBeUndefined()
    expect(Object.keys(r.dimensionScores).length).toBe(0)
  })

  it('敏感题命中 → riskFlag=1', () => {
    const qws = [q(1, [{ id: 11, scores: { risk: 1 } }], true)]
    const r = strat.score({ '1': { optionIds: [11] } }, qws)
    expect(r.riskFlag).toBe(1)
  })

  it('raw 直接透传到 pct（上层再归一）', () => {
    const qws = [q(1, [{ id: 11, scores: { a: 7 } }])]
    const r = strat.score({ '1': { optionIds: [11] } }, qws)
    expect(r.dimensionScores.a).toEqual({ raw: 7, pct: 7 })
  })

  it('facet 码（父.子）自动派生 domain 分：domain === Σ facet', () => {
    const qws = [
      q(1, [{ id: 11, scores: { 'neuroticism.anxiety': 4 } }]),
      q(2, [{ id: 21, scores: { 'neuroticism.anger': 3 } }]),
      q(3, [{ id: 31, scores: { 'extraversion.warmth': 5 } }])
    ]
    const answers = { '1': { optionIds: [11] }, '2': { optionIds: [21] }, '3': { optionIds: [31] } }
    const r = strat.score(answers, qws)
    expect(r.dimensionScores['neuroticism.anxiety'].raw).toBe(4)
    expect(r.dimensionScores['neuroticism.anger'].raw).toBe(3)
    expect(r.dimensionScores['neuroticism'].raw).toBe(7) // 4 + 3
    expect(r.dimensionScores['extraversion'].raw).toBe(5)
  })

  it('无 `.` 的普通量表不产生任何派生维度（存量行为不变）', () => {
    const qws = [q(1, [{ id: 11, scores: { openness: 3, extraversion: 2 } }])]
    const r = strat.score({ '1': { optionIds: [11] } }, qws)
    expect(Object.keys(r.dimensionScores).sort()).toEqual(['extraversion', 'openness'])
  })

  it('answers 中的 __demo 等非题目键被忽略（按 question.id 查表）', () => {
    const qws = [q(1, [{ id: 11, scores: { a: 2 } }])]
    const r = strat.score({ '1': { optionIds: [11] }, __demo: { sex: 'F', age: 27 } } as any, qws)
    expect(r.dimensionScores.a.raw).toBe(2)
    expect(r.dimensionScores.__demo).toBeUndefined()
    expect(Object.keys(r.dimensionScores)).toEqual(['a'])
  })
})

describe('PercentileStrategy 百分位归一', () => {
  it('raw → pct 归一并裁剪 0–100', () => {
    const strat = new PercentileStrategy((dim) => (dim === 'a' ? { min: 0, max: 20 } : { min: 0, max: 100 }))
    const qws = [q(1, [{ id: 11, scores: { a: 10 } }])] as any
    const r = strat.score({ '1': { optionIds: [11] } }, qws)
    expect(r.dimensionScores.a.pct).toBe(50) // 10/20*100
  })

  it('超出区间被裁剪到 100', () => {
    const strat = new PercentileStrategy(() => ({ min: 0, max: 5 }))
    const qws = [q(1, [{ id: 11, scores: { a: 50 } }])] as any
    const r = strat.score({ '1': { optionIds: [11] } }, qws)
    expect(r.dimensionScores.a.pct).toBe(100)
  })
})

describe('ScoringEngine 策略分派', () => {
  it('已注册策略正确执行', () => {
    const engine = new ScoringEngine()
    const qws = [q(1, [{ id: 11, scores: { a: 2 } }])]
    const r = engine.execute('sum_dimension', { '1': { optionIds: [11] } }, qws)
    expect(r.dimensionScores.a.raw).toBe(2)
  })

  it('未知策略名 → 降级 sum_dimension，不抛错', () => {
    const engine = new ScoringEngine()
    const qws = [q(1, [{ id: 11, scores: { a: 4 } }])]
    const r = engine.execute('__unknown__', { '1': { optionIds: [11] } }, qws)
    expect(r.dimensionScores.a.raw).toBe(4)
  })
})
