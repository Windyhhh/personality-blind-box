import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { PaymentController } from './payment.controller'
import { Order } from './order.entity'
import { Quiz } from '../quiz/quiz.entity'
import { AnswerRecord } from '../answer/answer-record.entity'
import { ReportModule } from '../report/report.module'

@Module({
  imports: [TypeOrmModule.forFeature([Order, Quiz, AnswerRecord]), ReportModule],
  controllers: [PaymentController]
})
export class PaymentModule {}