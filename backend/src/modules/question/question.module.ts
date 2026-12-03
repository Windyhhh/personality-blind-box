import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { QuestionController } from './question.controller'
import { Question } from './question.entity'
import { Option } from './option.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Question, Option])],
  controllers: [QuestionController],
  exports: [TypeOrmModule]
})
export class QuestionModule {}