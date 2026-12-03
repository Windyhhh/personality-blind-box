import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler'
import { APP_GUARD, APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core'
import { AuthModule } from './modules/auth/auth.module'
import { UserModule } from './modules/user/user.module'
import { QuizModule } from './modules/quiz/quiz.module'
import { QuestionModule } from './modules/question/question.module'
import { AnswerModule } from './modules/answer/answer.module'
import { ReportModule } from './modules/report/report.module'
import { PaymentModule } from './modules/payment/payment.module'
import { AiModule } from './modules/ai/ai.module'
import { RelationModule } from './modules/relation/relation.module'
import { AdminModule } from './modules/admin/admin.module'
import { TransformInterceptor } from './common/transform.interceptor'
import { AllExceptionsFilter } from './common/all-exceptions.filter'

@Module({
  imports: [
    // 配置（.env）
    ConfigModule.forRoot({ isGlobal: true }),

    // 全局限流（默认宽松：60 秒 120 次；登录/支付在各自 controller 收紧）
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 120 }]),

    // 数据库（TypeORM + Better-SQLite3：开发环境零依赖）
    // 生产环境切换 MySQL：改 type: 'mysql' 并配置 DB_* 环境变量即可
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: process.env.DB_PATH || 'data/mindtest.sqlite',
      autoLoadEntities: true,
      synchronize: process.env.NODE_ENV !== 'production', // 开发自动建表，生产用 migration
      // 生产环境 MySQL 配置（留作参考）
      // type: 'mysql',
      // host: process.env.DB_HOST || 'localhost',
      // port: Number(process.env.DB_PORT || 3306),
      // username: process.env.DB_USER || 'root',
      // password: process.env.DB_PASS || '',
      // database: process.env.DB_NAME || 'mindtest',
      // charset: 'utf8mb4'
    }),

    // 业务模块
    AuthModule,
    UserModule,
    QuizModule,
    QuestionModule,
    AnswerModule,
    ReportModule,
    PaymentModule,
    AiModule,
    RelationModule,
    AdminModule
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_INTERCEPTOR, useClass: TransformInterceptor },
    { provide: APP_FILTER, useClass: AllExceptionsFilter }
  ]
})
export class AppModule {}