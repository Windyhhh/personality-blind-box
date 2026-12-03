import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AiService } from './ai.service'
import { AiController } from './ai.controller'
import { AnswerRecord } from '../answer/answer-record.entity'
import { Quiz } from '../quiz/quiz.entity'
import { Report } from '../report/report.entity'

@Module({
  imports: [TypeOrmModule.forFeature([AnswerRecord, Quiz, Report])],
  controllers: [AiController],
  providers: [AiService],
  exports: [AiService]
})
export class AiModule {}