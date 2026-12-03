import { Module } from '@nestjs/common'
import { AdminController } from './admin.controller'

/**
 * 后台管理（P2）：题库管理、用户数据看板、订单管理
 * P0 只留模块骨架，接口 P2 实现
 */
@Module({
  controllers: [AdminController]
})
export class AdminModule {}