import { buildBig5120Deep } from '../deep-report.big5-120'
import { computeBig5120Norm } from '../norm/big5-120.norm-apply'
import { isReversed, facetCodeOf, domainOf, DOMAIN_CODE } from '../norm/ipip-neo.layout'
import { DOMAIN_ORDER } from '../norm/ipip-neo.norm'
import reference from '../norm/__tests__/fixtures/ipip-neo-120.reference.json'

const quiz = { code: 'big5_120' } as any

/** 由参考作答模拟 sum_dimension 的 dimensionScores（domain + facet，pct 先 0） */
function simDimScores() {
  const out: Record<string, { raw: number; pct: number }> = {}
  const domRaw: Record<string, number> = {}
  ;(reference.answers as number[]).forEach((sel, i) => {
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

const allText = (blocks: any[]) =>
  blocks.map((b) => `${b.title || ''} ${b.content || ''} ${b.subtitle || ''} ${(b.dimensions || []).join(',')}`).join('\n')

describe('buildBig5120Deep', () => {
  it('常模版：含 5 域深剖 + facet 透视 + 百分位口径，无裸 facet 码', () => {
    const ds = simDimScores()
    const { scores, meta } = computeBig5120Norm(ds, { sex: 'F', age: 30 })
    const record = { dimensionScores: scores, typeResult: { norm: meta } } as any
    const blocks = buildBig5120Deep(quiz, record)

    // 5 段域级深剖
    const deepSecs = blocks.filter((b) => b.type === 'text' && /^深度剖析/.test(b.title || ''))
    expect(deepSecs).toHaveLength(5)
    // 有雷达、hero
    expect(blocks.some((b) => b.type === 'radar')).toBe(true)
    expect(blocks.some((b) => b.type === 'hero')).toBe(true)
    // 百分位口径
    expect(allText(blocks)).toMatch(/百分位/)
    // facet 透视出现"最突出/最不明显"
    expect(allText(blocks)).toMatch(/最突出/)
    // 绝不出现裸 facet 码（如 neuroticism.anxiety）
    expect(allText(blocks)).not.toMatch(/[a-z_]+\.[a-z_]+/)
  })

  it('降级版（无 norm）：仍出 5 域深剖，用相对分、不带百分位口径', () => {
    const ds = simDimScores()
    // 用 min/max 相对分近似（这里直接给 domain pct，facet 用 raw 折算无所谓，只验证不崩）
    for (const k of Object.keys(ds)) ds[k] = { raw: ds[k].raw, pct: Math.min(100, ds[k].raw) }
    const record = { dimensionScores: ds, typeResult: { norm: null } } as any
    const blocks = buildBig5120Deep(quiz, record)
    expect(blocks.filter((b) => b.type === 'text' && /^深度剖析/.test(b.title || ''))).toHaveLength(5)
    expect(allText(blocks)).not.toMatch(/百分位/)
    expect(allText(blocks)).not.toMatch(/[a-z_]+\.[a-z_]+/)
  })

  it('神经质高分落在「盲区预警」而非「优势全景」', () => {
    // 构造：神经质很高（情绪波动大），其余中等
    const ds: Record<string, { raw: number; pct: number }> = {}
    for (const letter of DOMAIN_ORDER) ds[DOMAIN_CODE[letter]] = { raw: 60, pct: 50 }
    ds['neuroticism'] = { raw: 100, pct: 90 }
    const record = { dimensionScores: ds, typeResult: { norm: null } } as any
    const blocks = buildBig5120Deep(quiz, record)
    const strong = blocks.find((b) => b.title === '优势全景 · 如何放大')!
    const weak = blocks.find((b) => b.title === '盲区预警 · 成长边界')!
    expect(weak.content).toContain('神经质')
    expect(strong.content).not.toContain('神经质')
  })

  it('神经质低分（情绪稳定）落在「优势全景」', () => {
    const ds: Record<string, { raw: number; pct: number }> = {}
    for (const letter of DOMAIN_ORDER) ds[DOMAIN_CODE[letter]] = { raw: 60, pct: 50 }
    ds['neuroticism'] = { raw: 30, pct: 10 }
    const record = { dimensionScores: ds, typeResult: { norm: null } } as any
    const blocks = buildBig5120Deep(quiz, record)
    expect(blocks.find((b) => b.title === '优势全景 · 如何放大')!.content).toContain('神经质')
  })

  it('首个正文可作 teaser（长度 > 20）', () => {
    const record = { dimensionScores: simDimScores(), typeResult: { norm: null } } as any
    const blocks = buildBig5120Deep(quiz, record)
    const firstText = blocks.find((b) => b.type === 'text' && typeof b.content === 'string' && b.content.trim().length > 20)
    expect(firstText).toBeTruthy()
  })

  it('90 天成长路径：个性化——含最强维度杠杆动作 + 最弱维度成长动作', () => {
    const ds: Record<string, { raw: number; pct: number }> = {}
    for (const letter of DOMAIN_ORDER) ds[DOMAIN_CODE[letter]] = { raw: 60, pct: 50 }
    ds['openness'] = { raw: 100, pct: 85 } // 效价最高 → anchor=开放性
    ds['neuroticism'] = { raw: 100, pct: 90 } // 效价最低 → focus=神经质
    const record = { dimensionScores: ds, typeResult: { norm: null } } as any
    const blocks = buildBig5120Deep(quiz, record)
    const path = blocks.find((b) => b.title === '90 天成长路径 · 为你定制')!
    expect(path).toBeTruthy()
    // 最弱维度=神经质 → 成长动作取情绪出口（valence 正确）
    expect(path.content).toContain('情绪固定出口')
    // 最强维度=开放性 → 杠杆动作含"小样"
    expect(path.content).toContain('小样')
    // 不再是旧的模板措辞
    expect(path.content).not.toContain('主动接一件能发挥它的小任务')
  })
})
