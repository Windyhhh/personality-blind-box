/**
 * 测试注册表：所有测试在此登记，系统统一读取。
 * 新增测试 = 新建模块文件 + 在 QUIZ_MODULES 加一行。
 */
import { MBTI16_QUIZ } from './quiz-mbti16'
import { BIG5_QUIZ } from './quiz-big5'
import { BIG5_120_QUIZ, BIG5_120_DIMS } from './quiz-big5-120'
import { PSYCH_AGE_QUIZ } from './quiz-psych-age'
import { SOUL_ANIMAL_QUIZ, SOUL_ANIMAL_TYPES } from './quiz-soul-animal'
import { LOVE_VIEW_QUIZ, LOVE_VIEW_TYPES } from './quiz-love-view'
import { HOLLAND_QUIZ, HOLLAND_TYPES } from './quiz-holland'
import { BRAIN_AGE_QUIZ } from './quiz-brain-age'
import { SOCIAL_ENERGY_QUIZ, SOCIAL_ENERGY_TYPES } from './quiz-social-energy'
import { ATTACHMENT_QUIZ, ATTACHMENT_TYPES, ATTACHMENT_DIMS } from './quiz-attachment'
import { COLOR_QUIZ, COLOR_TYPES } from './quiz-color-persona'
import { DECISION_QUIZ, DECISION_TYPES } from './quiz-decision-style'
import { PROCRASTINATION_MODULE } from './quiz-procrastination'
import { LOVE_BRAIN_MODULE } from './quiz-love-brain'
import { WORK_SLACK_MODULE } from './quiz-work-slack'
import { MILK_TEA_MODULE } from './quiz-milk-tea'
import { PHQ9_MODULE } from './quiz-phq9'
import { GAD7_MODULE } from './quiz-gad7'
import { PSS10_MODULE } from './quiz-pss10'
import { ISI_MODULE } from './quiz-isi'
import { TAROT_MODULE } from './quiz-tarot-persona'
import { ARCHETYPE_MODULE } from './quiz-inner-archetype'
import { PURE_LOVE_MODULE } from './quiz-pure-love'
import { CHARM_KILL_MODULE } from './quiz-charm-kill'
import { LOVE_QUALIFIED_MODULE } from './quiz-love-qualified'
import { CHAR_TEMP_MODULE } from './quiz-char-temp'
import { SOCIAL_PHOBIA_MODULE } from './quiz-social-phobia'
import { MENTAL_DRAIN_MODULE } from './quiz-mental-drain'
import { PEOPLE_PLEASER_MODULE } from './quiz-people-pleaser'
import { SINCERITY_MODULE } from './quiz-sincerity'
import { INNER_CHILD_MODULE } from './quiz-inner-child'
import { BANWEI_INDEX_MODULE } from './quiz-banwei-index'
import { JIANGHU_MODULE } from './quiz-jianghu'
import { SBTI_MODULE } from './quiz-sbti'
import { HP_HOUSE_MODULE } from './quiz-hp-house'
import { XIYOU_MODULE } from './quiz-xiyou'
import { ZHENHUAN_MODULE } from './quiz-zhenhuan'
import { DINO_MODULE } from './quiz-dino'
import { SANGUO_MODULE } from './quiz-sanguo'
import { SUPERPOWER_MODULE } from './quiz-superpower'
import { MOOD_BATTERY_MODULE } from './quiz-mood-battery'
import { SHUIHU_MODULE } from './quiz-shuihu'
import { NEIHAO_INDEX_MODULE } from './quiz-neihao-index'
import { CHUUNI_INDEX_MODULE } from './quiz-chuuni-index'
import { HONGLOU_MODULE } from './quiz-honglou'
import { SHOWOFF_INDEX_MODULE } from './quiz-showoff-index'
import { SHENE_INDEX_MODULE } from './quiz-shene-index'
import { FENGSHEN_MODULE } from './quiz-fengshen'
import { SHANHAI_MODULE } from './quiz-shanhai'
import { SIMP_INDEX_MODULE } from './quiz-simp-index'
import { EMO_INDEX_MODULE } from './quiz-emo-index'

export type MappingStrategy =
  | 'generic'
  | 'mbti16'
  | 'psych_age'
  | 'brain_age'
  | 'big5'
  | 'big5_120'
  | 'clinical'
  | 'attachment'
  | 'index'
  | 'combo'
  | 'profile'

/** 临床量表分级档 */
export interface ClinicalLevel {
  min: number
  max: number
  key: string
  label: string
  desc: string
  advice: string
  severity: string
}

/** 指数型分档（百分比 → 档位 + 金句 + 调侃解读） */
export interface IndexBand {
  min: number
  max: number
  key: string
  label: string
  catch: string
  desc: string
}

/** 组合结局型：隐藏/稀有结局触发规则 */
export interface ComboHidden {
  key: string
  label: string
  desc: string
  rarity: number
  catch?: string
  rule: { type: 'minCount'; tag: string; count: number } | { type: 'spread'; min: number; ceil: number }
}

/** 画像匹配型：抽象人格原型向量（对各维度的加权，正=越高越像，负=越低越像） */
export interface ProfilePrototype {
  key: string
  weights: Record<string, number>
}

/**
 * 二级维度（facet）声明。
 * code 采用 `父维度.子维度` 形式（如 neuroticism.anxiety），层级由分隔符表达，
 * 无需数据库加列。题目的 dimensionCode 指向 facet 全码，domain 分由子 facet 求和派生。
 */
export interface FacetDef {
  code: string
  name: string
  /** 所属 domain 维度码（如 neuroticism） */
  parent: string
  desc?: string
}

export interface QuizModule {
  quiz: any
  mapping: MappingStrategy
  /** generic 类型字典 */
  types?: Record<string, { label: string; desc: string }>
  /** 维度中文名 + 口语点评（运行时合并进 dimZh/dimCopy） */
  dims?: Record<string, { zh: string; copy: string }>
  /** 专业报告富内容（运行时合并进 TYPE_CONTENT） */
  content?: Record<string, any>
  /** 一句话人设（合并进 TYPE_CATCHPHRASE） */
  catchphrases?: Record<string, string>
  /** 题记 + 画像（合并进 QUIZ_INTRO，键为 quiz.code） */
  intro?: { intro: string; quote: string }
  /** 临床量表分级（mapping='clinical' 时使用） */
  levels?: ClinicalLevel[]
  /** 指数型（mapping='index'）：指数名 + 分档 */
  indexName?: string
  indexBands?: IndexBand[]
  /** 组合结局型（mapping='combo'）：隐藏/稀有结局规则（常规结局复用 types） */
  comboHidden?: ComboHidden[]
  /** 画像匹配型（mapping='profile'）：抽象人格原型向量（结果标签复用 types） */
  prototypes?: ProfilePrototype[]
  /** 理论依据 / 心理学科普说明（可选；科学量表→理论依据，趣味测试→心理学小课堂；不填走通用兜底） */
  psychNote?: string
}

export const QUIZ_MODULES: QuizModule[] = [
  { quiz: MBTI16_QUIZ, mapping: 'mbti16', psychNote: '十六型人格源自荣格的心理类型理论，经 Myers-Briggs 发展为四对偏好维度（E/I 精力方向、S/N 信息获取、T/F 决策方式、J/P 生活态度）。它在大众中极为流行、也便于自我表达，但在心理测量学上，学界对其信度、效度以及"非此即彼"的二分法存在较多争议。建议把它当作认识自己的语言，而非给人贴死的权威标签。' },
  { quiz: BIG5_QUIZ, mapping: 'big5', psychNote: '大五人格（Big Five / 五因素模型，OCEAN）是当代人格心理学最具实证支持的框架之一（Costa & McCrae 等），用开放性、尽责性、外向性、宜人性、神经质五个维度刻画人格。本测为简版自评，维度含义参照该模型，但题量有限、未做标准化常模，结果宜作自我了解的参考而非精确测量。' },
  { quiz: BIG5_120_QUIZ, mapping: 'big5_120', dims: BIG5_120_DIMS, psychNote: '本测基于 IPIP-NEO 开放条目库（Goldberg 等），对应大五人格的五大维度及各 6 个子面（facet），并以公开常模（如 Johnson, 2014）换算百分位。它比简版更细致，但仍属自评工具、跨语言等值性未经正式验证，结果供自我探索参考。' },
  { quiz: PSYCH_AGE_QUIZ, mapping: 'psych_age' },
  { quiz: SOUL_ANIMAL_QUIZ, mapping: 'generic', types: SOUL_ANIMAL_TYPES },
  { quiz: LOVE_VIEW_QUIZ, mapping: 'generic', types: LOVE_VIEW_TYPES },
  { quiz: HOLLAND_QUIZ, mapping: 'generic', types: HOLLAND_TYPES },
  { quiz: BRAIN_AGE_QUIZ, mapping: 'brain_age' },
  { quiz: SOCIAL_ENERGY_QUIZ, mapping: 'generic', types: SOCIAL_ENERGY_TYPES },
  { quiz: ATTACHMENT_QUIZ, mapping: 'attachment', types: ATTACHMENT_TYPES, dims: ATTACHMENT_DIMS, psychNote: '依恋理论源自 Bowlby，并经 Ainsworth 的实证研究发展；成人依恋常用"焦虑—回避"二维（如 ECR 量表）刻画为安全 / 焦虑 / 回避 / 恐惧四型。本测为简版自评，帮助你理解亲密关系中的倾向。依恋风格会随经历与关系而改变，并非固定标签。' },
  { quiz: COLOR_QUIZ, mapping: 'generic', types: COLOR_TYPES },
  { quiz: DECISION_QUIZ, mapping: 'generic', types: DECISION_TYPES },
  PROCRASTINATION_MODULE,
  LOVE_BRAIN_MODULE,
  WORK_SLACK_MODULE,
  MILK_TEA_MODULE,
  PHQ9_MODULE,
  GAD7_MODULE,
  PSS10_MODULE,
  ISI_MODULE,
  TAROT_MODULE,
  ARCHETYPE_MODULE,
  PURE_LOVE_MODULE,
  CHARM_KILL_MODULE,
  LOVE_QUALIFIED_MODULE,
  CHAR_TEMP_MODULE,
  SOCIAL_PHOBIA_MODULE,
  MENTAL_DRAIN_MODULE,
  PEOPLE_PLEASER_MODULE,
  SINCERITY_MODULE,
  INNER_CHILD_MODULE,
  BANWEI_INDEX_MODULE,
  JIANGHU_MODULE,
  SBTI_MODULE,
  HP_HOUSE_MODULE,
  XIYOU_MODULE,
  ZHENHUAN_MODULE,
  DINO_MODULE,
  SANGUO_MODULE,
  SUPERPOWER_MODULE,
  MOOD_BATTERY_MODULE,
  SHUIHU_MODULE,
  NEIHAO_INDEX_MODULE,
  CHUUNI_INDEX_MODULE,
  HONGLOU_MODULE,
  SHOWOFF_INDEX_MODULE,
  SHENE_INDEX_MODULE,
  FENGSHEN_MODULE,
  SHANHAI_MODULE,
  SIMP_INDEX_MODULE,
  EMO_INDEX_MODULE
]
