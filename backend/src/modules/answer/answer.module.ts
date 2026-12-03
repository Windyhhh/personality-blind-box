import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AnswerController } from './answer.controller'
import { AnswerService } from './answer.service'
import { AnswerRecord } from './answer-record.entity'
import { Quiz } from '../quiz/quiz.entity'
import { Question } from '../question/question.entity'
import { Option } from '../question/option.entity'
import { Dimension } from '../quiz/dimension.entity'
import { Report } from '../report/report.entity'
import { ScoringEngine } from './scoring.engine'

@Module({
  imports: [TypeOrmModule.forFeature([AnswerRecord, Quiz, Question, Option, Dimension, Report])],
  controllers: [AnswerController],
  providers: [AnswerService, ScoringEngine],
  exports: [AnswerService]
})
export class AnswerModule {}