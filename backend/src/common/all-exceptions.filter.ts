import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common'

/**
 * 全局异常过滤器：统一错误响应为 { code:<status>, msg, data:null }，HTTP 状态码保持一致。
 * - HttpException：沿用其状态码与 message（数组 message 合并成串）。
 * - 未知异常：500 + 通用文案，并记录堆栈。
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('Exception')

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const res = ctx.getResponse()
    const req = ctx.getRequest()

    let status = HttpStatus.INTERNAL_SERVER_ERROR
    let msg = '服务器开小差了，请稍后再试'

    if (exception instanceof HttpException) {
      status = exception.getStatus()
      const resp = exception.getResponse() as any
      if (typeof resp === 'string') {
        msg = resp
      } else if (resp && typeof resp === 'object') {
        const m = resp.message
        msg = Array.isArray(m) ? m.join('；') : m || exception.message
      } else {
        msg = exception.message
      }
    } else {
      // 未知异常：记录堆栈便于排查
      this.logger.error(
        `Unhandled ${req?.method} ${req?.url}: ${(exception as Error)?.message}`,
        (exception as Error)?.stack
      )
    }

    res.status(status).json({ code: status, msg, data: null })
  }
}
