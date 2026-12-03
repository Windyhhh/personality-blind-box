import { Injectable, UnauthorizedException } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

/** JWT 守卫：标注 @UseGuards(JwtAuthGuard) 的接口需要登录 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any) {
    if (err || !user) {
      throw new UnauthorizedException('请先登录')
    }
    return user
  }
}