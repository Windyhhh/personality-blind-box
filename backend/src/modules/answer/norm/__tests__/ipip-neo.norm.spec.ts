import {
  pickNorm,
  tScore,
  percentile,
  scoreLevel,
  normScore,
  DOMAIN_ORDER,
  MIN_AGE,
  MAX_AGE,
  NormAgeOutOfRangeError,
  Dom
} from '../ipip-neo.norm'
import { RAW_NORMS_120 } from '../ipip-neo.norm.data'
import {
  slotOf,
  domainOf,
  facetIndexOf,
  facetCodeOf,
  isReversed,
  REVERSED_120,
  FACET_NAMES,
  DOMAIN_CODE,
  TOTAL_ITEMS,
  ITEMS_PER_FACET,
  TOTAL_SLOTS
} from '../ipip-neo.layout'
import reference from './fixtures/ipip-neo-120.reference.json'

describe('IPIP-NEO-120 常模表选取', () => {
  it('8 张表覆盖男女 × 4 个年龄档', () => {
    expect(RAW_NORMS_120).toHaveLength(8)
    expect(RAW_NORMS_120.every((t) => t.ns.length === 71)).toBe(true)
    expect(RAW_NORMS_120.map((t) => t.id).sort()).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })

  it.each([
    ['M', 16, 1],
    ['M', 20, 1],
    ['M', 21, 2],
    ['M', 40, 2],
    ['M', 41, 3],
    ['M', 60, 3],
    ['M', 61, 4],
    ['M', 99, 4],
    ['F', 20, 5],
    ['F', 21, 6],
    ['F', 41, 7],
    ['F', 61, 8]
  ] as Array<['M' | 'F', number, number]>)('pickNorm(%s, %i) → 表 %i', (sex, age, id) => {
    expect(pickNorm(sex, age).id).toBe(id)
  })

  it('性别未知取男女逐项平均（id=0，保留 2 位小数，与参考实现一致）', () => {
    const n = pickNorm('N', 30)
    expect(n.id).toBe(0)
    const m = pickNorm('M', 30)
    const f = pickNorm('F', 30)
    const avg2 = (a: number, b: number) => Math.round(((a + b) / 2) * 100) / 100
    for (const dom of DOMAIN_ORDER) {
      expect(n.domains[dom].mean).toBe(avg2(m.domains[dom].mean, f.domains[dom].mean))
      expect(n.domains[dom].sd).toBe(avg2(m.domains[dom].sd, f.domains[dom].sd))
      n.facets[dom].forEach((e, i) => {
        expect(e.mean).toBe(avg2(m.facets[dom][i].mean, f.facets[dom][i].mean))
        expect(e.sd).toBe(avg2(m.facets[dom][i].sd, f.facets[dom][i].sd))
      })
    }
  })

  it('年龄越界抛出 NormAgeOutOfRangeError', () => {
    expect(() => pickNorm('M', MIN_AGE - 1)).toThrow(NormAgeOutOfRangeError)
    expect(() => pickNorm('M', MAX_AGE + 1)).toThrow(NormAgeOutOfRangeError)
    expect(() => pickNorm('M', NaN)).toThrow(NormAgeOutOfRangeError)
  })

  it('每张表都有 5 个 domain 与 5×6 个 facet 的均值/标准差，且标准差为正', () => {
    for (const raw of RAW_NORMS_120) {
      const t = pickNorm(raw.sex, raw.minAge === 0 ? MIN_AGE : raw.minAge)
      for (const dom of DOMAIN_ORDER) {
        expect(t.domains[dom].sd).toBeGreaterThan(0)
        expect(t.facets[dom]).toHaveLength(6)
        for (const f of t.facets[dom]) expect(f.sd).toBeGreaterThan(0)
      }
    }
  })
})

describe('T 分与百分位', () => {
  it('原始分等于均值时 T = 50', () => {
    expect(tScore(20, { mean: 20, sd: 4 })).toBe(50)
  })
  it('每偏离 1 个标准差，T 变动 10', () => {
    expect(tScore(24, { mean: 20, sd: 4 })).toBe(60)
    expect(tScore(16, { mean: 20, sd: 4 })).toBe(40)
  })
  it('标准差异常时回退 T=50，不产生 NaN/Infinity', () => {
    expect(tScore(20, { mean: 20, sd: 0 })).toBe(50)
    expect(tScore(20, { mean: 20, sd: -1 })).toBe(50)
    expect(tScore(20, undefined as any)).toBe(50)
    expect(Number.isFinite(tScore(20, { mean: 20, sd: 0 }))).toBe(true)
  })

  it('T 分低于 32 夹取为 1，高于 73 夹取为 99', () => {
    expect(percentile(31.9)).toBe(1)
    expect(percentile(-100)).toBe(1)
    expect(percentile(73.1)).toBe(99)
    expect(percentile(200)).toBe(99)
  })
  it('全区间单调不减、恒落在 1~99（尾部伪影已被修掉）', () => {
    for (let t = 20; t < 90; t += 0.25) {
      const a = percentile(t)
      const b = percentile(t + 0.25)
      expect(b).toBeGreaterThanOrEqual(a)
      expect(a).toBeGreaterThanOrEqual(1)
      expect(a).toBeLessThanOrEqual(99)
    }
    // 中段必须严格递增，避免整段被夹平而测不出问题
    for (let t = 35; t < 68; t += 1) expect(percentile(t + 1)).toBeGreaterThan(percentile(t))
    // 三次多项式极值点之后不再回落
    expect(percentile(71)).toBe(99)
    expect(percentile(73)).toBe(99)
  })
  it('T=50 对应约 50 百分位', () => {
    expect(percentile(50)).toBeCloseTo(50, 0)
  })
  it('非有限输入回退 50', () => {
    expect(percentile(NaN)).toBe(50)
  })

  it('等级按百分位的 int 截断判定（45 / 55 阈值）', () => {
    expect(scoreLevel(44.9)).toBe('low')
    expect(scoreLevel(45)).toBe('average')
    expect(scoreLevel(55)).toBe('average')
    expect(scoreLevel(55.9)).toBe('average')
    expect(scoreLevel(56)).toBe('high')
  })

  it('normScore 同时给出 T、展示百分位与等级', () => {
    const r = normScore(20, { mean: 20, sd: 4 })
    expect(r.t).toBe(50)
    expect(r.pct).toBe(Math.round(r.pctRaw))
    expect(r.level).toBe(scoreLevel(r.pctRaw))
  })
})

describe('题号 → domain / facet 映射', () => {
  it('30 个槽位，每槽 4 题，共 120 题', () => {
    expect(TOTAL_SLOTS).toBe(30)
    expect(TOTAL_ITEMS / TOTAL_SLOTS).toBe(ITEMS_PER_FACET)
  })

  it('每个 facet 恰好 4 题，且题号为 slot / +30 / +60 / +90', () => {
    const buckets = new Map<string, number[]>()
    for (let k = 1; k <= TOTAL_ITEMS; k++) {
      const code = facetCodeOf(k)
      if (!buckets.has(code)) buckets.set(code, [])
      buckets.get(code)!.push(k)
    }
    expect(buckets.size).toBe(30)
    for (const [, items] of buckets) {
      expect(items).toHaveLength(4)
      expect(items).toEqual([items[0], items[0] + 30, items[0] + 60, items[0] + 90])
    }
  })

  it('每个 domain 覆盖 6 个 facet、24 题', () => {
    for (const dom of DOMAIN_ORDER) {
      const items = Array.from({ length: TOTAL_ITEMS }, (_, i) => i + 1).filter((k) => domainOf(k) === dom)
      expect(items).toHaveLength(24)
      expect(new Set(items.map(facetIndexOf))).toEqual(new Set([1, 2, 3, 4, 5, 6]))
    }
  })

  // 与参考仓库原始题面逐条核对过的锚点
  it.each([
    [1, 'N', 1, 'neuroticism.anxiety'],
    [2, 'E', 1, 'extraversion.friendliness'],
    [3, 'O', 1, 'openness.imagination'],
    [4, 'A', 1, 'agreeableness.trust'],
    [5, 'C', 1, 'conscientiousness.self_efficacy'],
    [6, 'N', 2, 'neuroticism.anger'],
    [7, 'E', 2, 'extraversion.gregariousness'],
    [10, 'C', 2, 'conscientiousness.orderliness'],
    [118, 'O', 6, 'openness.liberalism'],
    [119, 'A', 6, 'agreeableness.sympathy'],
    [120, 'C', 6, 'conscientiousness.cautiousness']
  ] as Array<[number, Dom, number, string]>)('题 %i → %s%i (%s)', (k, dom, idx, code) => {
    expect(domainOf(k)).toBe(dom)
    expect(facetIndexOf(k)).toBe(idx)
    expect(facetCodeOf(k)).toBe(code)
  })

  it('slotOf 在 1..30 循环', () => {
    expect(slotOf(1)).toBe(1)
    expect(slotOf(30)).toBe(30)
    expect(slotOf(31)).toBe(1)
    expect(slotOf(120)).toBe(30)
  })

  it('反向计分清单 55 题、升序、无重复、全部落在 1..120', () => {
    expect(REVERSED_120).toHaveLength(55)
    expect(new Set(REVERSED_120).size).toBe(55)
    expect([...REVERSED_120]).toEqual([...REVERSED_120].sort((a, b) => a - b))
    expect(REVERSED_120.every((k) => k >= 1 && k <= TOTAL_ITEMS)).toBe(true)
    expect(isReversed(9)).toBe(true)
    expect(isReversed(120)).toBe(true)
    expect(isReversed(1)).toBe(false)
  })

  it('facet 名称表：5 domain × 6 facet，key 全局唯一', () => {
    const keys: string[] = []
    for (const dom of DOMAIN_ORDER) {
      expect(FACET_NAMES[dom]).toHaveLength(6)
      for (const f of FACET_NAMES[dom]) keys.push(`${DOMAIN_CODE[dom]}.${f.key}`)
    }
    expect(new Set(keys).size).toBe(30)
  })
})

/**
 * 与参考 Python 实现的交叉验算。
 * 基准 fixture 由 five-factor-e 对 data/IPIP-NEO/120/answers.json 计算后导出，
 * 已随仓库提交，因此本用例不依赖 .reference/ 是否存在。
 */
describe('交叉验算：与 five-factor-e 参考实现一致', () => {
  const answers = reference.answers as number[]

  /** 反向计分后按 facet 求和；domain 分 = 其 6 个 facet 之和 */
  function scoreRaw() {
    const facetRaw = new Map<string, number>()
    const domainRaw = {} as Record<Dom, number>
    for (const dom of DOMAIN_ORDER) domainRaw[dom] = 0
    answers.forEach((sel, i) => {
      const k = i + 1
      const v = isReversed(k) ? 6 - sel : sel
      const code = facetCodeOf(k)
      facetRaw.set(code, (facetRaw.get(code) || 0) + v)
      domainRaw[domainOf(k)] += v
    })
    return { facetRaw, domainRaw }
  }

  it('120 条作答、取值 1~5', () => {
    expect(answers).toHaveLength(120)
    expect(answers.every((v) => v >= 1 && v <= 5)).toBe(true)
  })

  it('facet 原始分之和等于 domain 原始分，domain 落在 24~120', () => {
    const { facetRaw, domainRaw } = scoreRaw()
    for (const dom of DOMAIN_ORDER) {
      const sum = FACET_NAMES[dom].reduce((acc, f) => acc + (facetRaw.get(`${DOMAIN_CODE[dom]}.${f.key}`) || 0), 0)
      expect(sum).toBe(domainRaw[dom])
      expect(domainRaw[dom]).toBeGreaterThanOrEqual(24)
      expect(domainRaw[dom]).toBeLessThanOrEqual(120)
    }
  })

  for (const c of reference.cases as any[]) {
    it(`${c.sex}/${c.age}：5 个 domain 百分位与参考实现误差 < 1`, () => {
      const { domainRaw } = scoreRaw()
      const table = pickNorm(c.sex, c.age)
      for (const dom of DOMAIN_ORDER) {
        const mine = percentile(tScore(domainRaw[dom], table.domains[dom]))
        expect(Math.abs(mine - c.domains[dom])).toBeLessThan(1)
        expect(scoreLevel(mine)).toBe(c.domainLevels[dom])
      }
    })

    it(`${c.sex}/${c.age}：30 个 facet 百分位与等级均与参考实现一致`, () => {
      const { facetRaw } = scoreRaw()
      const table = pickNorm(c.sex, c.age)
      for (const dom of DOMAIN_ORDER) {
        FACET_NAMES[dom].forEach((f, idx) => {
          const raw = facetRaw.get(`${DOMAIN_CODE[dom]}.${f.key}`)!
          const mine = percentile(tScore(raw, table.facets[dom][idx]))
          const ref = c.facets[`${dom}${idx + 1}`]
          expect(ref.key).toBe(f.key)
          expect(Math.abs(mine - ref.pct)).toBeLessThan(1)
          expect(scoreLevel(mine)).toBe(ref.level)
        })
      }
    })
  }
})
