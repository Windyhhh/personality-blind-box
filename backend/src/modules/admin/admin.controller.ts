import { Controller, Get } from '@nestjs/common'

/** 后台管理接口（P2 实现） */
@Controller('admin')
export class AdminController {
  @Get('health')
  health() {
    return { status: 'ok', module: 'admin (P2)' }
  }
}