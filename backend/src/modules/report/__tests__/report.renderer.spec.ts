import { ReportBuilder, DomainFacetsView } from '../report.renderer'

describe('ReportBuilder.domainFacets', () => {
  const view: DomainFacetsView = {
    code: 'neuroticism',
    name: '神经质',
    pct: 72,
    t: 55.9,
    level: 'high',
    summary: '你的情绪信号较强。',
    facets: [
      { code: 'neuroticism.anxiety', name: '焦虑', pct: 80, t: 58, level: 'high', desc: '容易担忧' },
      { code: 'neuroticism.anger', name: '愤怒', pct: 40, t: 47, level: 'average' }
    ]
  }

  it('产出 domain_facets 块并携带 domain 与 facet 明细', () => {
    const blocks = new ReportBuilder().domainFacets(view).build()
    expect(blocks).toHaveLength(1)
    const b = blocks[0]
    expect(b.type).toBe('domain_facets')
    expect(b.title).toBe('神经质')
    expect(b.code).toBe('neuroticism')
    expect(b.pct).toBe(72)
    expect(b.level).toBe('high')
    expect(b.facets).toHaveLength(2)
    expect(b.facets[0]).toMatchObject({ code: 'neuroticism.anxiety', name: '焦虑', pct: 80, level: 'high' })
  })

  it('title 可覆盖', () => {
    const blocks = new ReportBuilder().domainFacets(view, '情绪稳定性画像').build()
    expect(blocks[0].title).toBe('情绪稳定性画像')
  })

  it('与其它块可链式组合、顺序稳定', () => {
    const blocks = new ReportBuilder().hero('X', 'y').domainFacets(view).text('尾注').build()
    expect(blocks.map((b) => b.type)).toEqual(['hero', 'domain_facets', 'text'])
  })
})
