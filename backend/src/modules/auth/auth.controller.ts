import { Body, Controller, Post, Get, Req, UseGuards } from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'
import { AuthService } from './auth.service'
import { JwtAuthGuard } from './jwt-auth.guard'

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  /** 登录（小程序传 code；H5 调试不传） */
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @Post('login')
  login(@Body() body: { code?: string }) {
    return this.authService.login(body?.code)
  }

  /** 获取当前登录用户（用于前端校验 token 有效性） */
  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@Req() req: any) {
    return { userId: req.user.userId, openid: req.user.openid }
  }
}