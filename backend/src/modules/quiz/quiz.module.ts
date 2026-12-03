import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { QuizController } from './quiz.controller'
import { Quiz } from './quiz.entity'
import { Dimension } from './dimension.entity'
import { Question } from '../question/question.entity'
import { Option } from '../question/option.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Quiz, Dimension, Question, Option])],
  controllers: [QuizController]
})
export class QuizModule {}