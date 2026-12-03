import { Injectable } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'
import { ConfigService } from '@nestjs/config'

/** 生产必须显式配置强密钥；缺失即 fail-fast。开发保留显式本地默认。 */
export function resolveJwtSecret(config: ConfigService): string {
  const secret = config.get<string>('JWT_SECRET')
  if (secret) return secret
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET 未配置：生产环境必须设置强随机密钥')
  }
  return 'dev_local_only_secret'
}

/** JWT 策略：从 Authorization: Bearer xxx 提取并校验 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: resolveJwtSecret(config)
    })
  }

  async validate(payload: { sub: number; openid: string }) {
    return { userId: payload.sub, openid: payload.openid }
  }
}
