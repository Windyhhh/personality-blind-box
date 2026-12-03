import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { RelationController } from './relation.controller'
import { RelationService } from './relation.service'
import { RelationMatch } from './relation-match.entity'
import { AnswerRecord } from '../answer/answer-record.entity'
import { Quiz } from '../quiz/quiz.entity'

@Module({
  imports: [TypeOrmModule.forFeature([RelationMatch, AnswerRecord, Quiz])],
  controllers: [RelationController],
  providers: [RelationService]
})
export class RelationModule {}