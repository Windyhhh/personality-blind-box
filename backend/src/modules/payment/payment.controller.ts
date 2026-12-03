import { Controller, Get, Param, Post, Body, Req, UseGuards, BadRequestException, NotFoundException } from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Order } from './order.entity'
import { Quiz } from '../quiz/quiz.entity'
import { AnswerRecord } from '../answer/answer-record.entity'
import { ReportService } from '../report/report.service'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

/**
 * 支付模块（P1 模拟实现）
 * 生产环境接入微信支付 v3：
 * - 统一下单（JSAPI/APP）→ 返回 prepay_id
 * - 支付回调（notify）→ 验签 → 更新订单 → 解锁报告
 *
 * 本地开发：mock_pay 一键模拟支付成功（同环境联调）
 */
@UseGuards(JwtAuthGuard)
@Controller('payment')
export class PaymentController {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(Quiz) private quizRepo: Repository<Quiz>,
    @InjectRepository(AnswerRecord) private recordRepo: Repository<AnswerRecord>,
    private reportService: ReportService
  ) {}

  /** 创建支付订单（解锁深度报告） */
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @Post('create')
  async create(@Req() req: any, @Body() body: { recordId: number }) {
    // 价格取自测试配置；免费测试不允许下单
    const record = await this.recordRepo.findOne({ where: { id: body.recordId, userId: req.user.userId } })
    if (!record) throw new NotFoundException('记录不存在')
    const quiz = await this.quizRepo.findOne({ where: { id: record.quizId } })
    const amountFen = quiz?.priceFen ?? 0
    if (amountFen <= 0) throw new BadRequestException('该测试无需付费')

    const orderNo = `M${Date.now()}${Math.floor(Math.random() * 10000)}`

    const order = this.orderRepo.create({
      orderNo,
      userId: req.user.userId,
      productType: 1,
      productId: body.recordId,
      amountFen,
      status: 0
    })
    await this.orderRepo.save(order)

    return {
      orderNo,
      payParams: {
        // 生产环境：微信支付 v3 返回 { appId, timeStamp, nonceStr, package: 'prepay_id=...', signType, paySign }
        mock: true,
        amountFen
      }
    }
  }

  /** 查询支付结果 */
  @Get('query/:orderNo')
  async query(@Req() req: any, @Param('orderNo') orderNo: string) {
    const order = await this.orderRepo.findOne({ where: { orderNo, userId: req.user.userId } })
    if (!order) throw new BadRequestException('订单不存在')
    return { orderNo: order.orderNo, status: order.status, amountFen: order.amountFen }
  }

  /** 模拟支付成功（本地联调用，生产环境由微信回调触发） */
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @Post('mock-pay/:orderNo')
  async mockPay(@Req() req: any, @Param('orderNo') orderNo: string) {
    const order = await this.orderRepo.findOne({ where: { orderNo, userId: req.user.userId } })
    if (!order) throw new NotFoundException('订单不存在')
    if (order.status === 1) return { orderNo, status: 1, already: true }

    // 模拟微信支付回调：更新订单状态
    order.status = 1
    order.transactionId = `MOCK_${Date.now()}`
    order.paidAt = new Date()
    await this.orderRepo.save(order)

    // 解锁深度报告（productType=1 深度报告，productId=recordId）
    if (order.productType === 1 && order.productId) {
      await this.reportService.unlock(order.productId, order.userId)
    }

    return { orderNo: order.orderNo, status: 1, paid: true }
  }
}