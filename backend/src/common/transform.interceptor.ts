import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

/**
 * 统一成功响应结构：把 2xx 返回包裹为 { code: 0, msg: 'ok', data }。
 * 不改 HTTP 状态码；前端 request.ts 见 code===0 自动解包 data。
 */
@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(map((data) => ({ code: 0, msg: 'ok', data: data ?? null })))
  }
}
