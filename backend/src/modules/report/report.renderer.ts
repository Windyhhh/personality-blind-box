/**
 * 报告渲染引擎（Report Renderer）—— 模板块驱动
 *
 * 输出：一组有序的块（block），前端按 type 渲染。
 * 新增报告样式 = 新增 block 类型，不改核心。
 */

export type ReportBlock = {
  type: 'hero' | 'radar' | 'bar' | 'text' | 'pair' | 'chips' | 'matches' | 'quote' | 'tagline' | 'dichotomy' | 'versus' | 'funcstack' | 'compass' | 'domain_facets' | 'insights' | 'share' | string
  [key: string]: any
}

/** domain_facets 块：一个 domain（含百分位/T/等级/描述）+ 其 6 个 facet 明细 */
export interface FacetView {
  code: string
  name: string
  pct: number
  t: number
  level: 'low' | 'average' | 'high'
  desc?: string
}
export interface DomainFacetsView {
  code: string
  name: string
  pct: number
  t: number
  level: 'low' | 'average' | 'high'
  /** domain 层描述（高/中/低对应文案） */
  summary: string
  facets: FacetView[]
}

/** 天干地支：维度中文名（前端也可映射，这里兜底） */
const DIM_NAMES_ZH: Record<string, string> = {
  openness: '开放性',
  conscientiousness: '尽责性',
  extraversion: '外向性',
  agreeableness: '宜人性',
  neuroticism: '神经质'
}

export class ReportBuilder {
  private blocks: ReportBlock[] = []

  /** 大标签（结果第一屏） */
  hero(label: string, subtitle: string): this {
    this.blocks.push({ type: 'hero', label, subtitle })
    return this
  }

  /** 雷达图（维度值 0~100）；names 可选：维度码→中文名 */
  radar(dimensions: string[], values: Record<string, number>, title = '维度画像', names?: Record<string, string>): this {
    this.blocks.push({ type: 'radar', dimensions, values, title, names })
    return this
  }

  /** 柱状图 */
  bar(items: Array<{ label: string; value: number }>, title = '详细分析'): this {
    this.blocks.push({ type: 'bar', items, title })
    return this
  }

  /** 文本段落 */
  text(content: string, title?: string): this {
    this.blocks.push({ type: 'text', content, title })
    return this
  }

  /** 关键词标签胶囊 */
  chips(items: string[], title = '关键词'): this {
    this.blocks.push({ type: 'chips', items, title })
    return this
  }

  /** 最佳匹配（类型码 + 名称） */
  matches(items: Array<{ type: string; name: string }>, title = '最佳匹配'): this {
    this.blocks.push({ type: 'matches', items, title })
    return this
  }

  /** 配对推荐 */
  pair(text: string): this {
    this.blocks.push({ type: 'pair', text })
    return this
  }

  /** 题记引言（叙事级开篇引语） */
  quote(text: string): this {
    this.blocks.push({ type: 'quote', text })
    return this
  }

  /** 一句话人设（可截图/可转发的梗味签名） */
  tagline(text: string): this {
    this.blocks.push({ type: 'tagline', text })
    return this
  }

  /** 核心速览：3 条高浓度画像（最鲜明/签名天赋/成长边界） */
  insights(items: Array<{ kind: string; label: string; head: string; desc: string }>, title = '核心速览'): this {
    this.blocks.push({ type: 'insights', title, items })
    return this
  }

  /** 双极天平条（如 MBTI 四维 E/I、S/N…） */
  dichotomy(items: Array<Record<string, any>>, title = '四维天平'): this {
    this.blocks.push({ type: 'dichotomy', items, title })
    return this
  }

  /** 优势 vs 短板 左右对照 */
  versus(leftItems: any[], rightItems: any[], leftTitle = '天赋', rightTitle = '成长边界'): this {
    this.blocks.push({
      type: 'versus',
      left: { title: leftTitle, items: leftItems },
      right: { title: rightTitle, items: rightItems }
    })
    return this
  }

  /** 荣格认知功能栈（主导/辅助/第三/劣势） */
  funcStack(items: Array<Record<string, any>>, title = '认知功能栈'): this {
    this.blocks.push({ type: 'funcstack', items, title })
    return this
  }

  /** 分享卡（预留） */
  share(card: string): this {
    this.blocks.push({ type: 'share', card })
    return this
  }

  /** 人格罗盘（二维 circumplex：x/y ∈ -1~1） */
  compass(x: number, y: number, labels: Record<string, string>, quadrant: string, title = '人格罗盘'): this {
    this.blocks.push({ type: 'compass', x, y, labels, quadrant, title })
    return this
  }

  /**
   * 两级维度块：一个 domain 的百分位/T/等级/描述 + 6 个 facet 横条明细。
   * 用于 big5_120 这类「主维度 + 细分面」结构的科学量表。
   */
  domainFacets(view: DomainFacetsView, title?: string): this {
    this.blocks.push({ type: 'domain_facets', title: title || view.name, ...view })
    return this
  }

  build(): ReportBlock[] {
    return this.blocks
  }
}

/** 维度名中文映射工具 */
export function dimNameZh(code: string): string {
  return DIM_NAMES_ZH[code] || code
}