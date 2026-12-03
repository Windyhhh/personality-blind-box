import { Injectable, UnauthorizedException, Logger } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { ConfigService } from '@nestjs/config'
import axios from 'axios'
import { User } from '../user/user.entity'

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name)

  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    private jwt: JwtService,
    private config: ConfigService
  ) {}

  /**
   * 微信登录：code 换 openid（小程序）
   * H5 开发环境：无 code 时走「游客模式」（生成随机 openid），便于本地联调
   */
  async login(code?: string) {
    let openid: string
    let unionid: string | null = null

    if (code) {
      // 微信 jscode2session
      const appid = this.config.get('WX_APPID', '')
      const secret = this.config.get('WX_SECRET', '')
      const res = await axios.get('https://api.weixin.qq.com/sns/jscode2session', {
        params: { appid, secret, js_code: code, grant_type: 'authorization_code' },
        timeout: 10_000
      })
      if (res.data?.errcode) {
        this.logger.error(`微信登录失败: ${JSON.stringify(res.data)}`)
        throw new UnauthorizedException('微信登录失败，请重试')
      }
      openid = res.data.openid
      unionid = res.data.unionid || null
    } else {
      // 游客模式（H5 开发）：openid 前缀 guest_，同一设备稳定
      const deviceId = this.config.get('DEVICE_ID', 'h5-dev')
      openid = `guest_${deviceId}`
    }

    // 查找或创建用户
    let user = await this.userRepo.findOne({ where: { openid } })
    if (!user) {
      user = this.userRepo.create({ openid, unionid, lastLoginAt: new Date() })
    } else {
      user.lastLoginAt = new Date()
    }
    await this.userRepo.save(user)

    // 签发 token
    const token = this.jwt.sign({ sub: user.id, openid: user.openid })
    return {
      token,
      user: this.toUserDTO(user)
    }
  }

  private toUserDTO(user: User) {
    return {
      id: user.id,
      nickname: user.nickname,
      avatarUrl: user.avatarUrl,
      gender: user.gender,
      createdAt: user.createdAt
    }
  }
}