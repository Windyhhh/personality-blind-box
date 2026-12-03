import { mapMbti16, mapPsychAge, mapGenericType, mapBrainAge, mapClinical, mapAttachment, mapIndex, mapCombo, mapProfile } from '../type-mapping'
import { MODULE_BY_CODE } from '../dimension.dict'

const s = (raw: number, pct = raw) => ({ raw, pct })

describe('type-mapping', () => {
  it('mapMbti16 取每组高分字母拼出类型', () => {
    const scores = {
      E: s(9), I: s(3),
      S: s(2), N: s(8),
      T: s(7), F: s(4),
      J: s(6), P: s(5)
    }
    const r = mapMbti16(scores)
    expect(r.type).toBe('ENTJ')
    expect(typeof r.label).toBe('string')
    expect(r.label.length).toBeGreaterThan(0)
  })

  it('mapMbti16 平分时取前者（>=）', () => {
    const scores = { E: s(5), I: s(5), S: s(5), N: s(5), T: s(5), F: s(5), J: s(5), P: s(5) }
    expect(mapMbti16(scores).type).toBe('ESTJ')
  })

  it('mapPsychAge 命中区间并回带 raw', () => {
    const r = mapPsychAge({ psych_age: s(20) })
    expect(r.type).toBe('psych_age')
    expect(r.raw).toBe(20)
    expect(typeof r.label).toBe('string')
  })

  it('mapBrainAge 命中区间并回带 raw', () => {
    const r = mapBrainAge({ brain_age: s(18) })
    expect(r.type).toBe('brain_age')
    expect(r.raw).toBe(18)
  })

  it('mapGenericType 取原始分最高维度', () => {
    const types = {
      red: { label: '红色', desc: '热情' },
      blue: { label: '蓝色', desc: '严谨' }
    }
    const r = mapGenericType({ red: s(9), blue: s(3) }, types)
    expect(r.type).toBe('red')
    expect(r.label).toBe('红色')
  })

  it('mapGenericType 空分数回退探索者', () => {
    const r = mapGenericType({}, {})
    expect(r.type).toBe('generic')
    expect(r.label).toBe('探索者')
  })

  it('mapClinical 按总分命中档位并返回 severity', () => {
    const levels = [
      { min: 0, max: 4, key: 'none', label: '正常', desc: '', advice: 'a', severity: 'low' },
      { min: 5, max: 27, key: 'high', label: '偏高', desc: '', advice: 'b', severity: 'high' }
    ]
    const r = mapClinical({ phq9: s(12) }, levels)
    expect(r.raw).toBe(12)
    expect(r.type).toBe('high')
    expect(r.severity).toBe('high')
  })

  it('mapClinical 无 levels 时优雅回退', () => {
    const r = mapClinical({ phq9: s(3) }, [])
    expect(r.type).toBe('clinical')
    expect(r.raw).toBe(3)
  })
})

describe('mapAttachment 焦虑×回避 二维象限', () => {
  const TYPES = {
    secure: { label: '安全型', desc: 'a' },
    anxious: { label: '焦虑型', desc: 'b' },
    avoidant: { label: '回避型', desc: 'c' },
    fearful: { label: '恐惧型', desc: 'd' }
  }
  const at = (anxPct: number, avoPct: number) =>
    mapAttachment({ anxiety: { raw: 0, pct: anxPct }, avoidance: { raw: 0, pct: avoPct } }, TYPES)

  it('低焦虑 + 低回避 → 安全型', () => {
    const r = at(30, 30)
    expect(r.type).toBe('secure')
    expect(r.label).toBe('安全型')
  })
  it('高焦虑 + 低回避 → 焦虑型', () => {
    expect(at(80, 20).type).toBe('anxious')
  })
  it('低焦虑 + 高回避 → 回避型', () => {
    expect(at(20, 80).type).toBe('avoidant')
  })
  it('高焦虑 + 高回避 → 恐惧型', () => {
    expect(at(80, 80).type).toBe('fearful')
  })
  it('恰好等于中点归「低」侧 → 安全型；并回带两维数值', () => {
    const r = at(50, 50)
    expect(r.type).toBe('secure')
    expect(r.anxiety).toBe(50)
    expect(r.avoidance).toBe(50)
  })
  it('缺维度时按中点兜底 → 安全型', () => {
    expect(mapAttachment({}, TYPES).type).toBe('secure')
  })
})

describe('mapIndex 指数型', () => {
  const bands = [
    { min: 0, max: 30, key: 'fresh', label: '清新脱俗', catch: 'a', desc: '低档解读' },
    { min: 31, max: 60, key: 'mild', label: '略有班味', catch: 'b', desc: '中档解读' },
    { min: 61, max: 85, key: 'heavy', label: '班味浓郁', catch: 'c', desc: '高档解读' },
    { min: 86, max: 100, key: 'max', label: '班味冲天', catch: 'd', desc: '封顶解读' }
  ]
  it('按单指数维度 pct 命中档位，label 带百分比与指数名', () => {
    const r = mapIndex({ banwei: s(15, 71) }, bands, '班味浓度')
    expect(r.type).toBe('heavy')
    expect(r.index).toBe(71)
    expect(r.label).toBe('班味浓度 71%')
    expect(r.bandLabel).toBe('班味浓郁')
    expect(r.desc).toBe('高档解读')
  })
  it('超界/缝隙取最后一档兜底，不报错', () => {
    const r = mapIndex({ banwei: s(0, 999) }, bands, '班味浓度')
    expect(r.type).toBe('max')
  })
})

describe('mapCombo 组合结局型', () => {
  const TYPES = {
    xia: { label: '游侠', desc: 'a' },
    ming: { label: '名门', desc: 'b' },
    mo: { label: '魔道', desc: 'c' },
    yin: { label: '隐士', desc: 'd' }
  }
  const HIDDEN = [
    { key: 'tyrant', label: '枭雄', desc: 'x', rarity: 6, catch: 'k1', rule: { type: 'minCount' as const, tag: 'mo', count: 6 } },
    { key: 'monk', label: '扫地僧', desc: 'y', rarity: 9, catch: 'k2', rule: { type: 'minCount' as const, tag: 'yin', count: 6 } },
    { key: 'omniscient', label: '百晓生', desc: 'z', rarity: 12, catch: 'k3', rule: { type: 'spread' as const, min: 4, ceil: 3 } }
  ]

  it('未触发隐藏 → 取主导 tag 常规结局，回带 endingsTotal', () => {
    const r = mapCombo({ xia: s(5), ming: s(2), mo: s(1), yin: s(0) }, TYPES, HIDDEN)
    expect(r.type).toBe('xia')
    expect(r.label).toBe('游侠')
    expect(r.hidden).toBe(false)
    expect(r.endingsTotal).toBe(7) // 4 常规 + 3 隐藏
  })

  it('minCount 命中 → 隐藏结局（枭雄），带 rarity/catch', () => {
    const r = mapCombo({ xia: s(1), ming: s(0), mo: s(6), yin: s(1) }, TYPES, HIDDEN)
    expect(r.type).toBe('tyrant')
    expect(r.hidden).toBe(true)
    expect(r.rarity).toBe(6)
    expect(r.catch).toBe('k1')
  })

  it('spread 命中 → 四门均沾且无高峰（百晓生）', () => {
    const r = mapCombo({ xia: s(2), ming: s(2), mo: s(2), yin: s(2) }, TYPES, HIDDEN)
    expect(r.type).toBe('omniscient')
    expect(r.hidden).toBe(true)
    expect(r.rarity).toBe(12)
  })

  it('隐藏按声明顺序优先于常规；mo 主导但未达阈值仍走常规', () => {
    const r = mapCombo({ xia: s(1), ming: s(1), mo: s(4), yin: s(1) }, TYPES, HIDDEN)
    expect(r.type).toBe('mo')
    expect(r.hidden).toBe(false)
  })

  it('空分数优雅兜底', () => {
    const r = mapCombo({}, TYPES, HIDDEN)
    expect(r.hidden).toBe(false)
    expect(r.endingsTotal).toBe(7)
  })
})

describe('mapProfile 画像匹配型', () => {
  const TYPES = {
    malo: { label: '吗喽', desc: 'a' },
    imsb: { label: '自我攻击者', desc: 'b' },
    boss: { label: '领导者', desc: 'c' }
  }
  const PROTOS: Array<{ key: string; weights: Record<string, number> }> = [
    { key: 'malo', weights: { bailan: 2, confidence: -1 } },
    { key: 'imsb', weights: { neihao: 2.5, confidence: -1.5 } },
    { key: 'boss', weights: { confidence: 2, social: 1, please: -1.5 } }
  ]

  it('高摆烂低自信画像 → 命中吗喽', () => {
    const r = mapProfile({ bailan: s(0, 90), neihao: s(0, 30), confidence: s(0, 10) }, TYPES, PROTOS)
    expect(r.type).toBe('malo')
    expect(r.label).toBe('吗喽')
  })

  it('高内耗低自信画像 → 命中自我攻击者', () => {
    const r = mapProfile({ neihao: s(0, 95), confidence: s(0, 20), bailan: s(0, 20) }, TYPES, PROTOS)
    expect(r.type).toBe('imsb')
  })

  it('负权重生效：高自信高社交低讨好 → 命中领导者', () => {
    const r = mapProfile({ confidence: s(0, 90), social: s(0, 80), please: s(0, 10) }, TYPES, PROTOS)
    expect(r.type).toBe('boss')
  })

  it('无原型时优雅兜底', () => {
    const r = mapProfile({ bailan: s(0, 50) }, TYPES, [])
    expect(r.type).toBe('profile')
    expect(r.label).toBe('抽象人')
  })

  it('并列最高分按声明顺序取先者', () => {
    const protos = [
      { key: 'malo', weights: { bailan: 1 } },
      { key: 'imsb', weights: { bailan: 1 } }
    ]
    const r = mapProfile({ bailan: s(0, 60) }, TYPES, protos)
    expect(r.type).toBe('malo')
  })
})

describe('跨界 IP 人格系列（profile 引擎复用）', () => {
  const prof = (code: string, scores: Record<string, { raw: number; pct: number }>) => {
    const mod = MODULE_BY_CODE.get(code)
    return mapProfile(scores, mod?.types, mod?.prototypes)
  }

  it('hp_house：高野心 → 斯莱特林；高勇气 → 格兰芬多', () => {
    expect(prof('hp_house', { ambition: s(0, 90), bravery: s(0, 20), wisdom: s(0, 20), loyalty: s(0, 10) }).type).toBe('slytherin')
    expect(prof('hp_house', { bravery: s(0, 90), ambition: s(0, 20), wisdom: s(0, 20), loyalty: s(0, 30) }).type).toBe('gryffindor')
  })

  it('xiyou_persona：高叛逆 → 孙悟空；高欲望 → 猪八戒', () => {
    expect(prof('xiyou_persona', { rebel: s(0, 90), desire: s(0, 20), steady: s(0, 20), faith: s(0, 10) }).type).toBe('wukong')
    expect(prof('xiyou_persona', { desire: s(0, 90), rebel: s(0, 20), steady: s(0, 20), faith: s(0, 10) }).type).toBe('bajie')
  })

  it('zhenhuan_persona：高权谋高锋芒 → 甄嬛；高权谋高隐忍低锋芒 → 皇后（差异化）', () => {
    expect(prof('zhenhuan_persona', { strategy: s(0, 80), edge: s(0, 80), endure: s(0, 30), insecure: s(0, 10) }).type).toBe('zhenhuan')
    expect(prof('zhenhuan_persona', { strategy: s(0, 80), endure: s(0, 80), edge: s(0, 10), insecure: s(0, 10) }).type).toBe('huanghou')
  })

  it('zhenhuan_persona：纯高锋芒 → 华妃；高敏感 → 安陵容', () => {
    expect(prof('zhenhuan_persona', { edge: s(0, 90), strategy: s(0, 20), endure: s(0, 20), insecure: s(0, 10) }).type).toBe('huafei')
    expect(prof('zhenhuan_persona', { insecure: s(0, 90), endure: s(0, 50), strategy: s(0, 10), edge: s(0, 10) }).type).toBe('anlingrong')
  })
})

describe('趣味合集第一弹（profile + index 引擎复用）', () => {
  const prof = (code: string, scores: Record<string, { raw: number; pct: number }>) => {
    const mod = MODULE_BY_CODE.get(code)
    return mapProfile(scores, mod?.types, mod?.prototypes)
  }

  it('dino_persona：高攻击 → 霸王龙；高群居 → 迅猛龙', () => {
    expect(prof('dino_persona', { attack: s(0, 90), defense: s(0, 20), freedom: s(0, 20), social: s(0, 10) }).type).toBe('trex')
    expect(prof('dino_persona', { social: s(0, 90), attack: s(0, 20), defense: s(0, 20), freedom: s(0, 10) }).type).toBe('velociraptor')
  })

  it('sanguo_persona：高枭雄 → 曹操；高仁德 → 刘备', () => {
    expect(prof('sanguo_persona', { ambition: s(0, 90), virtue: s(0, 20), wit: s(0, 20), steady: s(0, 10) }).type).toBe('caocao')
    expect(prof('sanguo_persona', { virtue: s(0, 90), ambition: s(0, 20), wit: s(0, 20), steady: s(0, 10) }).type).toBe('liubei')
  })

  it('superpower：高利他 → 治愈之手；高洞察 → 读心术；掌控+自由并高 → 瞬间移动', () => {
    expect(prof('superpower', { care: s(0, 90), control: s(0, 20), insight: s(0, 20), escape: s(0, 10) }).type).toBe('heal')
    expect(prof('superpower', { insight: s(0, 90), control: s(0, 20), escape: s(0, 20), care: s(0, 10) }).type).toBe('mindread')
    expect(prof('superpower', { control: s(0, 75), escape: s(0, 75), insight: s(0, 10), care: s(0, 10) }).type).toBe('teleport')
  })

  it('mood_battery：低分 → 电量耗尽；高分 → 满电元气', () => {
    const mod = MODULE_BY_CODE.get('mood_battery')
    expect(mapIndex({ energy: s(2, 10) }, mod?.indexBands, mod?.indexName).type).toBe('empty')
    expect(mapIndex({ energy: s(20, 95) }, mod?.indexBands, mod?.indexName).type).toBe('full')
  })
})

describe('趣味合集第二弹（profile + index 引擎复用）', () => {
  const prof = (code: string, scores: Record<string, { raw: number; pct: number }>) => {
    const mod = MODULE_BY_CODE.get(code)
    return mapProfile(scores, mod?.types, mod?.prototypes)
  }

  it('shuihu_persona：高义气→宋江 / 高智谋→吴用 / 高鲁莽→李逵 / 高隐忍→林冲', () => {
    expect(prof('shuihu_persona', { yiqi: s(0, 90), wit: s(0, 20), reckless: s(0, 20), endure: s(0, 10) }).type).toBe('songjiang')
    expect(prof('shuihu_persona', { wit: s(0, 90), yiqi: s(0, 20), reckless: s(0, 20), endure: s(0, 10) }).type).toBe('wuyong')
    expect(prof('shuihu_persona', { reckless: s(0, 90), yiqi: s(0, 20), wit: s(0, 20), endure: s(0, 10) }).type).toBe('likui')
    expect(prof('shuihu_persona', { endure: s(0, 90), yiqi: s(0, 20), wit: s(0, 20), reckless: s(0, 10) }).type).toBe('linchong')
  })

  it('neihao_index：低分→毫无波澜；高分→内耗之王', () => {
    const mod = MODULE_BY_CODE.get('neihao_index')
    expect(mapIndex({ neihao: s(1, 8) }, mod?.indexBands, mod?.indexName).type).toBe('calm')
    expect(mapIndex({ neihao: s(20, 95) }, mod?.indexBands, mod?.indexName).type).toBe('king')
  })

  it('chuuni_index：低分→中二绝缘体；高分→中二病晚期', () => {
    const mod = MODULE_BY_CODE.get('chuuni_index')
    expect(mapIndex({ chuuni: s(1, 8) }, mod?.indexBands, mod?.indexName).type).toBe('normal')
    expect(mapIndex({ chuuni: s(20, 95) }, mod?.indexBands, mod?.indexName).type).toBe('final')
  })
})

describe('趣味合集第三弹（profile + index 引擎复用）', () => {
  const prof = (code: string, scores: Record<string, { raw: number; pct: number }>) => {
    const mod = MODULE_BY_CODE.get(code)
    return mapProfile(scores, mod?.types, mod?.prototypes)
  }

  it('honglou_persona：敏感→黛玉 / 圆融→宝钗 / 精明→熙凤 / 豪爽→湘云', () => {
    expect(prof('honglou_persona', { sensitive: s(0, 90), tactful: s(0, 20), shrewd: s(0, 20), hearty: s(0, 10) }).type).toBe('daiyu')
    expect(prof('honglou_persona', { tactful: s(0, 90), sensitive: s(0, 20), shrewd: s(0, 20), hearty: s(0, 10) }).type).toBe('baochai')
    expect(prof('honglou_persona', { shrewd: s(0, 90), sensitive: s(0, 20), tactful: s(0, 20), hearty: s(0, 10) }).type).toBe('xifeng')
    expect(prof('honglou_persona', { hearty: s(0, 90), sensitive: s(0, 20), tactful: s(0, 20), shrewd: s(0, 10) }).type).toBe('xiangyun')
  })

  it('showoff_index：低分→小透明；高分→显眼包本包', () => {
    const mod = MODULE_BY_CODE.get('showoff_index')
    expect(mapIndex({ showoff: s(1, 8) }, mod?.indexBands, mod?.indexName).type).toBe('invisible')
    expect(mapIndex({ showoff: s(20, 95) }, mod?.indexBands, mod?.indexName).type).toBe('star')
  })

  it('shene_index：低分→社恐晚期；高分→社牛之王', () => {
    const mod = MODULE_BY_CODE.get('shene_index')
    expect(mapIndex({ shene: s(1, 8) }, mod?.indexBands, mod?.indexName).type).toBe('phobia')
    expect(mapIndex({ shene: s(20, 95) }, mod?.indexBands, mod?.indexName).type).toBe('king')
  })
})

describe('趣味合集第四弹（profile + index 引擎复用）', () => {
  const prof = (code: string, scores: Record<string, { raw: number; pct: number }>) => {
    const mod = MODULE_BY_CODE.get(code)
    return mapProfile(scores, mod?.types, mod?.prototypes)
  }

  it('fengshen_persona：叛逆→哪吒 / 忠勇→杨戬 / 谋略→姜子牙 / 魅力→妲己', () => {
    expect(prof('fengshen_persona', { rebel: s(0, 90), valor: s(0, 20), strategy: s(0, 20), charm: s(0, 10) }).type).toBe('nezha')
    expect(prof('fengshen_persona', { valor: s(0, 90), rebel: s(0, 20), strategy: s(0, 20), charm: s(0, 10) }).type).toBe('yangjian')
    expect(prof('fengshen_persona', { strategy: s(0, 90), rebel: s(0, 20), valor: s(0, 20), charm: s(0, 10) }).type).toBe('jiangziya')
    expect(prof('fengshen_persona', { charm: s(0, 90), rebel: s(0, 20), valor: s(0, 20), strategy: s(0, 10) }).type).toBe('daji')
  })

  it('shanhai_beast：高洁→凤凰 / 仁厚→麒麟 / 欲望→饕餮 / 博学→白泽', () => {
    expect(prof('shanhai_beast', { noble: s(0, 90), benevolent: s(0, 20), desire: s(0, 20), erudite: s(0, 10) }).type).toBe('fenghuang')
    expect(prof('shanhai_beast', { benevolent: s(0, 90), noble: s(0, 20), desire: s(0, 20), erudite: s(0, 10) }).type).toBe('qilin')
    expect(prof('shanhai_beast', { desire: s(0, 90), noble: s(0, 20), benevolent: s(0, 20), erudite: s(0, 10) }).type).toBe('taotie')
    expect(prof('shanhai_beast', { erudite: s(0, 90), noble: s(0, 20), benevolent: s(0, 20), desire: s(0, 10) }).type).toBe('baize')
  })

  it('simp_index：低分→恋爱清醒；高分→舔狗本狗', () => {
    const mod = MODULE_BY_CODE.get('simp_index')
    expect(mapIndex({ simp: s(1, 8) }, mod?.indexBands, mod?.indexName).type).toBe('clear')
    expect(mapIndex({ simp: s(20, 95) }, mod?.indexBands, mod?.indexName).type).toBe('king')
  })

  it('emo_index：低分→心态阳光；高分→emo 黑洞', () => {
    const mod = MODULE_BY_CODE.get('emo_index')
    expect(mapIndex({ emo: s(1, 8) }, mod?.indexBands, mod?.indexName).type).toBe('sunny')
    expect(mapIndex({ emo: s(20, 95) }, mod?.indexBands, mod?.indexName).type).toBe('blackhole')
  })
})





