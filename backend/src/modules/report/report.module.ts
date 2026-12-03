import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ReportController } from './report.controller'
import { ReportService } from './report.service'
import { Report } from './report.entity'
import { AnswerRecord } from '../answer/answer-record.entity'
import { Quiz } from '../quiz/quiz.entity'
import { AiModule } from '../ai/ai.module'

@Module({
  imports: [TypeOrmModule.forFeature([Report, AnswerRecord, Quiz]), AiModule],
  controllers: [ReportController],
  providers: [ReportService],
  exports: [ReportService]
})
export class ReportModule {}