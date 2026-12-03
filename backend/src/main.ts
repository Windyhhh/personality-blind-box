import { NestFactory } from '@nestjs/core'
import { ValidationPipe, Logger } from '@nestjs/common'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // 全局路由前缀（前端 /api 代理）
  app.setGlobalPrefix('api')

  // 全局参数校验
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true }
    })
  )

  // CORS：仅放行白名单来源（ALLOWED_ORIGINS 逗号分隔），回退到本地开发地址
  const allowed = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:8090')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  app.enableCors({
    origin: (origin, cb) => {
      // 无 origin（同源/服务端调用/curl）放行；否则校验白名单
      if (!origin || allowed.includes(origin)) return cb(null, true)
      return cb(new Error(`Origin not allowed by CORS: ${origin}`), false)
    },
    credentials: true
  })

  const port = process.env.PORT || 3000
  await app.listen(port)
  Logger.log(`🚀 心测后端已启动: http://localhost:${port}/api`, 'Bootstrap')
}
bootstrap()