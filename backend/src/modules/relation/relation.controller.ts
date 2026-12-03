import { Controller, Post, Get, Body, Param, Req, UseGuards, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { RelationMatch } from './relation-match.entity'
import { AnswerRecord } from '../answer/answer-record.entity'
import { RelationService } from './relation.service'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

/**
 * 双人匹配模块（P1 完整实现）
 * - 发起匹配（生成邀请 token）
 * - 通过 token 完成匹配（计算兼容度）
 * - 查询匹配结果
 */
@UseGuards(JwtAuthGuard)
@Controller('relation')
export class RelationController {
  constructor(
    @InjectRepository(RelationMatch) private matchRepo: Repository<RelationMatch>,
    @InjectRepository(AnswerRecord) private recordRepo: Repository<AnswerRecord>,
    private relationService: RelationService
  ) {}

  /** 发起匹配（生成邀请 token = 我的答题记录 shareToken） */
  @Post('invite')
  async invite(@Req() req: any, @Body() body: { recordId: number }) {
    const record = await this.recordRepo.findOne({ where: { id: body.recordId, userId: req.user.userId } })
    if (!record) throw new NotFoundException('记录不存在')
    if (!record.shareToken) {
      // 生成并保存
      record.shareToken = `invite_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
      await this.recordRepo.save(record)
    }
    return { shareToken: record.shareToken, quizId: record.quizId }
  }

  /** 通过 token 匹配（对方完成测试后，用此 token 关联双方，计算兼容度） */
  @Post('match')
  async match(@Req() req: any, @Body() body: { shareToken: string; myRecordId: number }) {
    return this.relationService.match(body.shareToken, body.myRecordId, req.user.userId)
  }

  /** 查询匹配结果 */
  @Get(':id')
  async result(@Req() req: any, @Param('id') id: string) {
    const match = await this.matchRepo.findOne({ where: { id: Number(id) } })
    if (!match) throw new NotFoundException('匹配不存在')
    return {
      id: match.id,
      quizId: match.quizId,
      compatScore: match.compatScore,
      detail: match.detail,
      status: match.status,
      createdAt: match.createdAt
    }
  }
}