import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common'
import { AnswerService } from './answer.service'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { AnswerInput } from './scoring.engine'

@UseGuards(JwtAuthGuard)
@Controller('answer')
export class AnswerController {
  constructor(private answerService: AnswerService) {}

  /** 创建答题会话 */
  @Post('start')
  start(@Req() req: any, @Body() body: { quizId: number }) {
    return this.answerService.start(req.user.userId, body.quizId)
  }

  /** 提交答案 */
  @Post('submit')
  submit(@Req() req: any, @Body() body: { recordId: number; answers: AnswerInput }) {
    return this.answerService.submit(req.user.userId, body.recordId, body.answers)
  }

  /** 我的历史 */
  @Get('history')
  history(@Req() req: any, @Query('page') page = 1, @Query('pageSize') pageSize = 20) {
    return this.answerService.history(req.user.userId, Number(page), Number(pageSize))
  }

  /** 综合人格档案（人生推演） */
  @Get('synthesis')
  synthesis(@Req() req: any) {
    return this.answerService.synthesis(req.user.userId)
  }

  /** 记录详情 */
  @Get(':id')
  detail(@Req() req: any, @Param('id') id: string) {
    return this.answerService.detail(req.user.userId, Number(id))
  }
}