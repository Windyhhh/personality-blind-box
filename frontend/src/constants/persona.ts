/**
 * 人格常量：主色 / 名人堂 / 优劣特质 / 类型形象映射
 * 主要覆盖 MBTI 16 型；其他量表按 label 哈希取通用形象。
 */

export const MBTI16 = [
  'INTJ', 'INTP', 'ENTJ', 'ENTP',
  'INFJ', 'INFP', 'ENFJ', 'ENFP',
  'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
  'ISTP', 'ISFP', 'ESTP', 'ESFP'
]

/** 类型 → 强调主色（暗底不变，仅强调色随型切换） */
export const TYPE_THEME: Record<string, string> = {
  INTJ: '#5C7CFA', INTP: '#7C6BF5', ENTJ: '#E8590C', ENTP: '#F59F00',
  INFJ: '#9775FA', INFP: '#B197FC', ENFJ: '#F783AC', ENFP: '#FCC419',
  ISTJ: '#4DABF7', ISFJ: '#38D9A9', ESTJ: '#FA5252', ESFJ: '#FFA94D',
  ISTP: '#74C0FC', ISFP: '#DA77F2', ESTP: '#FF922B', ESFP: '#FFD43B'
}

/** 类型 → 同类型名人（名人堂） */
export const TYPE_CELEBS: Record<string, string[]> = {
  INTJ: ['马斯克', '尼采', '扎克伯格'],
  INTP: ['爱因斯坦', '牛顿', '比尔·盖茨'],
  ENTJ: ['乔布斯', '拿破仑', '撒切尔'],
  ENTP: ['达·芬奇', '苏格拉底', '小罗伯特·唐尼'],
  INFJ: ['柏拉图', '马丁·路德·金', '甘地'],
  INFP: ['莎士比亚', '宫崎骏', '村上春树'],
  ENFJ: ['奥巴马', '奥普拉', '马拉拉'],
  ENFP: ['罗宾·威廉姆斯', '马克·吐温', '威尔·史密斯'],
  ISTJ: ['巴菲特', '默克尔', '华盛顿'],
  ISFJ: ['特蕾莎修女', '碧昂丝', '凯特王妃'],
  ESTJ: ['富兰克林', '希拉里', '索尼娅'],
  ESFJ: ['泰勒·斯威夫特', '休·杰克曼', '珍妮弗·加纳'],
  ISTP: ['爱德华·斯诺登', '克林特·伊斯特伍德', '迈克尔·乔丹'],
  ISFP: ['迈克尔·杰克逊', '奥黛丽·赫本', '鲍勃·迪伦'],
  ESTP: ['海明威', '马东', '玛丽莲·梦露'],
  ESFP: ['威尔·史密斯', '猫王', '碧昂丝']
}

/** 类型 → 优势 / 劣势（左右对照） */
export const TYPE_TRAITS: Record<string, { pros: string[]; cons: string[] }> = {
  INTJ: { pros: ['战略眼光', '独立', '果决'], cons: ['过度批判', '不近人情', '固执'] },
  INTP: { pros: ['逻辑缜密', '好奇', '客观'], cons: ['拖延', '疏离', '想太多'] },
  ENTJ: { pros: ['领导力', '高效', '自信'], cons: ['强势', '缺耐心', '不易共情'] },
  ENTP: { pros: ['创意', '善辩', '灵活'], cons: ['爱抬杠', '易分心', '难落地'] },
  INFJ: { pros: ['洞察', '理想主义', '共情'], cons: ['敏感', '完美主义', '易内耗'] },
  INFP: { pros: ['理想主义', '敏感细腻', '创造力'], cons: ['想太多', '拖延', '回避冲突'] },
  ENFJ: { pros: ['感染力', '利他', '组织力'], cons: ['过度付出', '在意评价', '易累'] },
  ENFP: { pros: ['热情', '想象力', '共情'], cons: ['三分钟热度', '情绪化', '难专注'] },
  ISTJ: { pros: ['可靠', '务实', '有条理'], cons: ['刻板', '不擅变通', '含蓄'] },
  ISFJ: { pros: ['体贴', '尽责', '细心'], cons: ['委屈自己', '怕冲突', '恋旧'] },
  ESTJ: { pros: ['执行力', '组织', '直率'], cons: ['固执', '强控制', '不够柔和'] },
  ESFJ: { pros: ['热心', '合群', '负责'], cons: ['在意面子', '怕拒绝', '易操心'] },
  ISTP: { pros: ['冷静', '动手强', '灵活'], cons: ['疏离', '厌束缚', '难表达'] },
  ISFP: { pros: ['温柔', '审美好', '真诚'], cons: ['优柔', '回避', '易受伤'] },
  ESTP: { pros: ['行动派', '机敏', '有魅力'], cons: ['冲动', '爱冒险', '缺耐心'] },
  ESFP: { pros: ['活力', '亲和', '乐观'], cons: ['贪玩', '怕无聊', '想太少'] }
}

/** 类型/标签 → 专属形象路径（命中 MBTI 用专属，否则按 label 哈希取通用） */
export function avatarFor(type?: string | null, label?: string | null): string {
  const t = (type || '').toUpperCase()
  if (MBTI16.includes(t)) return `/static/avatars/${t}.svg`
  const key = String(label || type || 'x')
  let h = 0
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0
  return `/static/avatars/g${h % 8}.svg`
}

/** 类型 → 主色（无映射走品牌紫） */
export function themeFor(type?: string | null): string {
  const t = (type || '').toUpperCase()
  return TYPE_THEME[t] || '#8B7BF5'
}
