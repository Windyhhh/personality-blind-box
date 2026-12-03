import { get, post } from '@/utils/request'
import type { QuizDTO, QuestionDTO, AnswerRecordDTO, ReportDTO, RelationMatchDTO, TypeResultDTO, SynthesisDTO, SubmitAnswers } from './types'

/** 测试（量表）相关 API */
export const quizApi = {
  /** 首页列表（分类/热门） */
  list: (params?: { category?: string; hot?: boolean; page?: number; pageSize?: number }) =>
    get<{ list: QuizDTO[]; total: number }>('/quiz/list', params, { auth: false }),

  /** 测试详情 */
  detail: (id: number) => get<QuizDTO>(`/quiz/${id}`, undefined, { auth: false }),

  /** 获取题目（选项式；仅返回 id/content，计分在服务端） */
  questions: (id: number) =>
    get<{ quiz: QuizDTO & { config?: any }; questions: QuestionDTO[] }>(`/quiz/${id}/questions`, undefined, { auth: false })
}

/** 答题相关 API */
export const answerApi = {
  /** 创建答题会话（开始测试） */
  start: (quizId: number) => post<{ recordId: number }>('/answer/start', { quizId }),

  /** 提交答案（选项式；answers 可含保留键 __demo 上报人口学信息） */
  submit: (recordId: number, answers: SubmitAnswers) =>
    post<AnswerRecordDTO>('/answer/submit', { recordId, answers }),

  /** 我的历史记录 */
  history: (page = 1, pageSize = 20) =>
    get<{ list: AnswerRecordDTO[]; total: number }>('/answer/history', { page, pageSize }),

  /** 单条记录详情 */
  detail: (id: number) => get<AnswerRecordDTO>(`/answer/${id}`),

  /** 综合人格档案（人生推演） */
  synthesis: () => get<SynthesisDTO>('/answer/synthesis')
}

/** 报告相关 API */
export const reportApi = {
  /** 获取报告（免费层；深度报告未解锁只返回免费） */
  get: (recordId: number) => get<ReportDTO>(`/report/${recordId}`),

  /** 获取深度报告（未解锁返回 {report, locked:true, teaser, priceFen, deepSections}） */
  deep: (recordId: number) =>
    get<{ report: ReportDTO; locked: boolean; teaser?: string; priceFen?: number; deepSections?: number }>(
      `/report/deep/${recordId}`
    ),

  /** 解锁深度报告 */
  unlock: (recordId: number) => post<ReportDTO>(`/report/unlock/${recordId}`)
}

/** 支付相关 API（P1） */
export const paymentApi = {
  /** 创建支付订单（解锁深度报告） */
  create: (recordId: number) => post<{ orderNo: string; payParams: any }>('/payment/create', { recordId }),

  /** 查询支付结果 */
  query: (orderNo: string) => get<{ status: number }>(`/payment/query/${orderNo}`),

  /** 模拟支付成功（本地联调） */
  mockPay: (orderNo: string) => post<{ orderNo: string; status: number; paid: boolean }>(`/payment/mock-pay/${orderNo}`)
}

/** 双人匹配相关 API（P1） */
export const relationApi = {
  /** 发起匹配（生成邀请 token + 所属 quizId） */
  invite: (recordId: number) => post<{ shareToken: string; quizId: number }>('/relation/invite', { recordId }),

  /** 通过 token 完成对方答题 */
  matchByToken: (shareToken: string, myRecordId: number) =>
    post<RelationMatchDTO>('/relation/match', { shareToken, myRecordId }),

  /** 查询匹配结果 */
  result: (id: number) => get<RelationMatchDTO>(`/relation/${id}`)
}

/** 用户相关 API */
export const userApi = {
  /** 微信登录（小程序）/ 游客登录（H5 开发） */
  login: (code?: string) => post<{ token: string; user: any }>('/auth/login', { code }, { auth: false }),

  /** 更新资料 */
  updateProfile: (data: { nickname?: string; avatarUrl?: string; gender?: number }) =>
    post('/user/profile', data)
}

/** AI 相关 API（P1） */
export const aiApi = {
  /** 发送 AI 对话消息（对话式测评） */
  chat: (recordId: number, message: string) =>
    post<{ reply: string; finished: boolean }>('/ai/chat', { recordId, message })
}

export type { QuizDTO, QuestionDTO, AnswerRecordDTO, ReportDTO, RelationMatchDTO, TypeResultDTO, SynthesisDTO }