/**
 * 维度字典 + 注册表胶水层。
 * - 维度中文名/点评/短标签字典，及取值助手（dimZh/dimCopy/...）。
 * - MODULE_BY_CODE / isGenericQuiz 查表。
 * - 模块加载时执行注册表合并：把各测试模块自带的 dims/content/catchphrases/intro
 *   合并进运行时字典（副作用，import 本文件即生效）。
 */
import { QUIZ_MODULES } from '../../../seed/registry'
import { TYPE_CONTENT, QUIZ_INTRO, TYPE_CATCHPHRASE } from './type-content'

export function dimZh(code: string): string {
  return DIM_ZH_MAP[code] || code
}
const DIM_ZH_MAP: Record<string, string> = {
  openness: '开放性',
  conscientiousness: '尽责性',
  extraversion: '外向性',
  agreeableness: '宜人性',
  neuroticism: '神经质',
  E: '外向',
  I: '内向',
  S: '实感',
  N: '直觉',
  T: '思考',
  F: '情感',
  J: '判断',
  P: '感知',
  psych_age: '心理年龄',
  wolf: '孤狼',
  fox: '灵狐',
  cat: '慵猫',
  eagle: '雄鹰',
  dolphin: '海豚',
  bear: '棕熊',
  romantic: '浪漫',
  rational: '理性',
  independent: '独立',
  attached: '依恋',
  free: '自由',
  realistic: '现实型',
  investigative: '研究型',
  artistic: '艺术型',
  social: '社会型',
  enterprising: '企业型',
  conventional: '常规型',
  brain_age: '大脑年龄',
  powerbank: '充电宝',
  nightowl: '夜猫子',
  loner: '独行侠',
  vibe: '氛围组',
  secure: '安全型',
  anxious: '焦虑型',
  avoidant: '回避型',
  fearful: '恐惧型',
  red: '红色',
  yellow: '黄色',
  blue: '蓝色',
  green: '绿色',
  analytical: '分析型',
  intuitive: '直觉型',
  decisive: '果断型',
  collaborative: '协商型'
}
// __APPEND_DICT__

/** 维度点评文案（{high,mid,low} 或单描述 string，口语化） */
type DimCopy = { high: string; mid: string; low: string } | string
const DIM_COPY: Record<string, DimCopy> = {
  // 大五（连续维度：高/中/低）
  openness: { high: '脑洞大、爱尝鲜，点子一个接一个', mid: '能务实也愿意尝新，弹性不错', low: '务实念旧，偏爱熟悉与确定' },
  conscientiousness: { high: '自律靠谱，说到做到', mid: '大事上心、小事随缘', low: '随性洒脱，偶尔会拖延' },
  extraversion: { high: '自带社牛体质，在人群里回血', mid: '能社交也能独处，全看心情', low: '慢热安静，独处才是你的充电方式' },
  agreeableness: { high: '共情力强、好相处，容易被信任', mid: '对人有分寸、亲疏有别', low: '直来直去，不太会刻意讨好' },
  neuroticism: { high: '情绪起伏明显，容易被压力和小事牵动', mid: '多数时候平稳，压力大时会有波动', low: '情绪底盘稳，扛得住事' },
  // MBTI 八字母（极向，单描述）
  E: '外向：在互动与人群里回血，表达欲强',
  I: '内向：独处充电，深度胜过热闹',
  S: '实感：相信经验与细节，脚踏实地',
  N: '直觉：爱联想与可能性，先看大局',
  T: '思考：讲逻辑与客观，就事论事',
  F: '情感：重感受与和谐，将心比心',
  J: '判断：喜欢计划与确定，说到做到',
  P: '感知：灵活随性，享受开放与临场',
  // 灵魂动物
  wolf: '孤狼：独立清醒，忠于自我，边界感强',
  fox: '灵狐：机敏灵活，情商在线，善于变通',
  cat: '慵猫：慵懒惬意、我行我素，讨厌被安排',
  eagle: '雄鹰：目标感强、格局大，敢闯敢拼',
  dolphin: '海豚：亲和治愈、共情力强，天生社交',
  bear: '棕熊：稳重可靠、慢热踏实，值得托付',
  // 恋爱观
  romantic: '浪漫：为爱心动，重仪式与心意',
  rational: '理性：清醒克制，先看合适再谈心动',
  independent: '独立：爱里也留自我空间，不黏不缠',
  attached: '依恋：重视亲密与回应，渴望被在乎',
  free: '自由：向往轻盈关系，讨厌束缚',
  // 霍兰德 RIASEC
  realistic: '现实型：动手实干，偏好具体可见的成果',
  investigative: '研究型：爱钻研与分析，好奇心驱动',
  artistic: '艺术型：重表达与审美，反感条条框框',
  social: '社会型：乐于助人，在人际中找到价值',
  enterprising: '企业型：有领导欲，敢推动与说服',
  conventional: '常规型：条理严谨，擅长规则与秩序',
  // 社交能量
  powerbank: '充电宝：社交续航强，越聊越有电',
  nightowl: '夜猫子：夜里能量在线，慢热但走心',
  loner: '独行侠：独处才回血，人多易耗电',
  vibe: '氛围组：天生气氛担当，在场就热闹',
  // 依恋类型
  secure: '安全型：信任而独立，能自在地亲密',
  anxious: '焦虑型：渴望回应，害怕被冷落',
  avoidant: '回避型：重视独立，回避过近的距离',
  fearful: '恐惧型：既渴望又害怕，矛盾拉扯',
  // 性格色彩
  red: '红色：热情表现、社交活力',
  yellow: '黄色：目标掌控、果断驱动',
  blue: '蓝色：严谨分析、追求完美',
  green: '绿色：温和稳定、与人为善',
  // 决策风格
  analytical: '分析型：重数据与逻辑，深思熟虑',
  intuitive: '直觉型：相信感觉，快速捕捉方向',
  decisive: '果断型：目标清晰，当机立断',
  collaborative: '协商型：兼听则明，重视共识'
}

/** 维度专属成长建议（用于最低维；无映射回退通用） */
const DIM_ADVICE: Record<string, string> = {
  openness: '偶尔跳出熟悉区，试一件没做过的小事，给灵感留条缝。',
  conscientiousness: '给目标拆一个"今天就能做完"的小步，用完成感养自律。',
  extraversion: '主动约一次小范围见面，社交像肌肉，练练就顺了。',
  agreeableness: '表达前先接住对方情绪一句，关系会顺很多。',
  neuroticism: '情绪上头时先离场 3 分钟，给自己一个缓冲再回应。'
}

/** 维度短标签（用于关键词 chips） */
const SHORT_TAG: Record<string, string> = {
  openness: '开放', conscientiousness: '尽责', extraversion: '外向', agreeableness: '宜人', neuroticism: '情绪波动',
  E: '外向', I: '内向', S: '实感', N: '直觉', T: '思考', F: '情感', J: '判断', P: '感知'
}

function levelOf(pct: number): 'high' | 'mid' | 'low' {
  return pct >= 66 ? 'high' : pct >= 33 ? 'mid' : 'low'
}
export function dimCopy(code: string, pct: number): string {
  const c = DIM_COPY[code]
  const l = levelOf(pct)
  if (typeof c === 'string') return c
  if (c) return c[l]
  return l === 'high' ? '这一块相当突出' : l === 'low' ? '相对低调一些' : '处在灵活的中间地带'
}
/** 去掉 dimCopy 里自带的「＜维度名＞：」前缀，避免与外部拼接的维度名重复 */
export function stripDimPrefix(code: string, text: string): string {
  const zh = dimZh(code)
  return text.startsWith(zh + '：') ? text.slice(zh.length + 1) : text
}
/** 依据最高分强度给「为什么是你」选措辞（避免 50 分也说"尤为突出"） */
export function prominenceWord(pct: number): string {
  if (pct >= 66) return '尤为突出'
  if (pct >= 50) return '略占上风'
  return '相对均衡'
}
export function dimAdvice(code: string): string {
  return DIM_ADVICE[code] || '试着给自己多一点耐心和练习空间，慢慢来就好。'
}
export function shortTag(code: string): string {
  return SHORT_TAG[code] || dimZh(code)
}

/* ============================================================
 * 注册表驱动：模块查表 + 运行时合并各模块的维度名/点评/富内容/人设/题记
 * 现有测试用 base 表兜底；新模块把数据写在自己文件里，在此自动合并。
 * ============================================================ */
export const MODULE_BY_CODE = new Map(QUIZ_MODULES.map((m) => [m.quiz.code, m]))
export function isGenericQuiz(code: string): boolean {
  return (MODULE_BY_CODE.get(code)?.mapping || 'generic') === 'generic'
}
for (const m of QUIZ_MODULES) {
  if (m.dims) {
    for (const [code, d] of Object.entries(m.dims)) {
      if (d.zh) DIM_ZH_MAP[code] = d.zh
      if (d.copy) DIM_COPY[code] = d.copy
    }
  }
  if (m.content) Object.assign(TYPE_CONTENT, m.content)
  if (m.catchphrases) Object.assign(TYPE_CATCHPHRASE, m.catchphrases)
  if (m.intro) QUIZ_INTRO[m.quiz.code] = m.intro
}

