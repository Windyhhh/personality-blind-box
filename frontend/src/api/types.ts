/** 类型定义（与后端 DTO 对应） */

/** 通用分页 */
export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

/** 选项 */
export interface OptionDTO {
  id: number
  content: string
  value?: string | null
  sortOrder: number
}

/** 题型 */
export type QType =
  | 'single_choice'
  | 'multi_choice'
  | 'text'
  | 'rating'
  | 'opinion_scale'
  | 'image_choice'
  | 'slider'
  | 'ai_dialogue'

/** 题目 */
export interface QuestionDTO {
  id: number
  content: string
  qtype: QType
  dimensionCode: string | null
  properties?: Record<string, any> | null
  isSensitive: boolean
  sortOrder: number
  options: OptionDTO[]
}

/** 测试（量表） */
export interface QuizAbout {
  instrument?: string
  basis?: string
  gains?: string[]
  audience?: string
  validity?: string
}

/** 系列分档（同 key 为同系列） */
export interface QuizSeries {
  key: string
  tier: 'quick' | 'full'
  order: number
}
/** 同系列其它档（详情接口返回） */
export interface SeriesPeer {
  id: number
  title: string
  subtitle: string
  tier: 'quick' | 'full' | null
  order: number
  questionCount: number
  estimatedMinutes: number
}

export interface QuizDTO {
  id: number
  code: string
  title: string
  subtitle: string
  description: string
  coverUrl: string | null
  category: string
  questionMode: number
  isDyadic: boolean
  isFree: boolean
  priceFen: number
  questionCount: number
  estimatedMinutes: number
  hot: number
  createdAt?: string
  credibility?: 'science' | 'fun'
  about?: QuizAbout | null
  series?: QuizSeries | null
  seriesPeers?: SeriesPeer[]
}

/** 类型结果（16型/心理年龄等） */
export interface TypeResultDTO {
  type: string
  label: string
  desc: string
  raw?: number
}

/** 答题记录 */
export interface AnswerRecordDTO {
  id: number
  quizId: number
  quizCode?: string
  quizTitle?: string
  status: number
  dimensionScores: Record<string, { raw: number; pct: number }>
  typeResult: TypeResultDTO | null
  resultSummary: string | null
  riskFlag: number
  shareToken: string
  submittedAt: string | null
}

/** 提交答案时随快照上报的人口学信息（保留键 __demo；用于常模选表） */
export interface DemographicsInput {
  sex: 'M' | 'F' | 'N'
  age: number
}
/** 提交答案体：题目答案 + 可选 __demo */
export type SubmitAnswers = Record<string, any> & { __demo?: DemographicsInput }

/** 报告块（渲染引擎数据） */
export interface ReportBlock {
  type: 'hero' | 'radar' | 'bar' | 'text' | 'pair' | 'share' | string
  [key: string]: any
}

/** 报告 */
export interface ReportDTO {
  id: number
  recordId: number
  reportType: number
  content: ReportBlock[]
  isLocked: boolean
  createdAt: string
}

/** 综合人格档案（人生推演） */
export interface SynthesisDTO {
  /** 0=无数据，1=初始画像，2=完整推演 */
  level: number
  blocks: ReportBlock[]
  completedCount: number
  quizCodes: string[]
}

/** 双人匹配结果 */
export interface RelationMatchDTO {
  id: number
  quizId: number
  compatScore: number
  detail: {
    model?: string
    romance: number
    friendship: number
    workplace: number
    radarA: Record<string, number>
    radarB: Record<string, number>
    message?: string
    typeA?: string
    typeB?: string
    blocks?: ReportBlock[]
    [key: string]: any
  }
  status: number
  createdAt: string
}

/** 用户 */
export interface User {
  id: number
  nickname: string
  avatarUrl: string | null
  gender: number
  createdAt: string
}