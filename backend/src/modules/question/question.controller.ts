import { Controller, Get } from '@nestjs/common'

/** 题目管理（P2 后台用）：P0 走种子数据/SQL 导入 */
@Controller('question')
export class QuestionController {
  @Get('health')
  health() {
    return { status: 'ok' }
  }
}