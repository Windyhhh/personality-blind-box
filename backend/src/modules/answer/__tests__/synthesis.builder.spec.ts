import { buildSynthesis, SynthRecord } from '../synthesis.builder'

const dim = (pct: number) => ({ raw: pct, pct })

/** 造一个 big5 五维分（domain 码），可选加 facet 键模拟 big5_120 */
function big5Dims(pcts: Partial<Record<string, number>>, withFacetNoise = false) {
  const base: Record<string, { raw: number; pct: number }> = {
    openness: dim(pcts.openness ?? 50),
    conscientiousness: dim(pcts.conscientiousness ?? 50),
    extraversion: dim(pcts.extraversion ?? 50),
    agreeableness: dim(pcts.agreeableness ?? 50),
    neuroticism: dim(pcts.neuroticism ?? 50)
  }
  if (withFacetNoise) {
    // facet 分故意给一个超高值，验证不会被当成雷达轴
    base['neuroticism.anxiety'] = dim(97)
    base['openness.imagination'] = dim(88)
  }
  return base
}

const radarOf = (blocks: any[]) => blocks.find((b) => b.type === 'radar')
const narrativeOf = (blocks: any[]) => blocks.find((b) => b.type === 'text' && b.title === '你的完整画像')
const BIG5_ZH = ['开放性', '尽责性', '外向性', '宜人性', '神经质']

describe('synthesis 接入 big5_120', () => {
  it('仅 big5_120：雷达为规范五维，无裸 facet 码轴', () => {
    const rec: SynthRecord = {
      quizCode: 'big5_120',
      quizTitle: '大五人格 · 完整版',
      dimensionScores: big5Dims({ openness: 80, neuroticism: 30 }, true),
      typeResult: { norm: { facets: { 'openness.imagination': { pct: 88 }, 'neuroticism.anxiety': { pct: 20 } } } }
    }
    const blocks = buildSynthesis([rec], 1)
    const radar = radarOf(blocks)
    expect(radar).toBeTruthy()
    // 五个 domain 都在
    for (const z of BIG5_ZH) expect(radar.dimensions).toContain(z)
    // 不得出现裸 facet 码
    expect(radar.dimensions.some((d: string) => d.includes('.'))).toBe(false)
    expect(radar.dimensions).not.toContain('neuroticism.anxiety')
  })

  it('常模版叙事使用人群百分位口径 + 点出突出 facet', () => {
    const rec: SynthRecord = {
      quizCode: 'big5_120',
      quizTitle: '完整版',
      dimensionScores: big5Dims({ openness: 82, neuroticism: 28 }, true),
      typeResult: { norm: { facets: { 'openness.imagination': { pct: 90 }, 'neuroticism.anxiety': { pct: 20 } } } }
    }
    const n = narrativeOf(buildSynthesis([rec], 1))
    expect(n.content).toMatch(/百分位/)
    expect(n.content).toContain('想象') // topFacet 中文名
  })

  it('big5 与 big5_120 共存：五维只计一次（用完整版），无双计', () => {
    const quick: SynthRecord = { quizCode: 'big5', quizTitle: '快测', dimensionScores: big5Dims({ openness: 40 }), typeResult: null }
    const full: SynthRecord = {
      quizCode: 'big5_120',
      quizTitle: '完整版',
      dimensionScores: big5Dims({ openness: 85 }, true),
      typeResult: { norm: { facets: {} } }
    }
    const radar = radarOf(buildSynthesis([quick, full], 2))
    // 每个 domain 中文名只出现一次
    for (const z of BIG5_ZH) {
      expect(radar.dimensions.filter((d: string) => d === z).length).toBe(1)
    }
    // 用完整版的值（开放性=85）而非快测（40）
    expect(radar.values['开放性']).toBe(85)
  })

  it('big5_120 + mbti16：雷达含五维 + MBTI 轴', () => {
    const full: SynthRecord = { quizCode: 'big5_120', quizTitle: '完整版', dimensionScores: big5Dims({}, true), typeResult: { norm: { facets: {} } } }
    const mbti: SynthRecord = {
      quizCode: 'mbti16',
      quizTitle: 'MBTI',
      dimensionScores: { E: dim(70), I: dim(30), S: dim(40), N: dim(60), T: dim(65), F: dim(35), J: dim(55), P: dim(45) },
      typeResult: { type: 'ENTJ', label: '指挥官' }
    }
    const radar = radarOf(buildSynthesis([full, mbti], 2))
    for (const z of BIG5_ZH) expect(radar.dimensions).toContain(z)
    // MBTI 主导极至少出现一个（如 外向）
    expect(radar.dimensions).toContain('外向')
  })

  it('仅 big5（无完整版）：非常模相对措辞，行为不变（回归）', () => {
    const rec: SynthRecord = {
      quizCode: 'big5',
      quizTitle: '快测',
      dimensionScores: big5Dims({ openness: 80, neuroticism: 30 }),
      typeResult: null
    }
    const blocks = buildSynthesis([rec], 1)
    const radar = radarOf(blocks)
    for (const z of BIG5_ZH) expect(radar.dimensions).toContain(z)
    const n = narrativeOf(blocks)
    expect(n.content).not.toMatch(/百分位/)
    expect(n.content).toMatch(/尤为突出|略微领先/)
  })

  it('大五 + MBTI：出「跨测一致性校验」块，含对照与结论', () => {
    const full: SynthRecord = {
      quizCode: 'big5_120',
      quizTitle: '完整版',
      dimensionScores: big5Dims({ extraversion: 72, openness: 65, conscientiousness: 60, agreeableness: 40 }, true),
      typeResult: { norm: { facets: {} } }
    }
    const mbti: SynthRecord = {
      quizCode: 'mbti16',
      quizTitle: 'MBTI',
      dimensionScores: { E: dim(70), I: dim(30), S: dim(40), N: dim(60), T: dim(35), F: dim(65), J: dim(58), P: dim(42) },
      typeResult: { type: 'ENFJ', label: '主人公' }
    }
    const cons = buildSynthesis([full, mbti], 2).find((b: any) => b.title === '跨测一致性校验')
    expect(cons).toBeTruthy()
    expect(cons!.content).toMatch(/一致|出入/)
    expect(cons!.content).toContain('外向倾向')
  })

  it('仅单框架：不出跨测一致性校验块', () => {
    const only: SynthRecord = {
      quizCode: 'big5',
      quizTitle: '快测',
      dimensionScores: big5Dims({ extraversion: 70 }),
      typeResult: null
    }
    expect(buildSynthesis([only], 1).some((b: any) => b.title === '跨测一致性校验')).toBe(false)
  })
})
