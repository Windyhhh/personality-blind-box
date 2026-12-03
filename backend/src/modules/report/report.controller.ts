import { Controller, Get, Post, Param, Req, UseGuards, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Report } from './report.entity'
import { ReportService } from './report.service'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@UseGuards(JwtAuthGuard)
@Controller('report')
export class ReportController {
  constructor(
    @InjectRepository(Report) private reportRepo: Repository<Report>,
    private reportService: ReportService
  ) {}

  /** 获取报告（免费层；深度报告若已解锁也返回） */
  @Get(':recordId')
  async get(@Req() req: any, @Param('recordId') recordId: string) {
    const report = await this.reportRepo.findOne({
      where: { recordId: Number(recordId), userId: req.user.userId },
      order: { reportType: 'ASC' }
    })
    if (!report) throw new NotFoundException('报告不存在')

    // 付费层未解锁时只返回免费层
    if (report.reportType === 2 && report.isLocked) {
      const free = await this.reportRepo.findOne({
        where: { recordId: Number(recordId), reportType: 1 }
      })
      if (!free) throw new NotFoundException('报告不存在')
      return this.toDTO(free)
    }

    return this.toDTO(report)
  }

  /** 获取深度报告（未生成则生成；未解锁返回免费层 + locked 标记） */
  @Get('deep/:recordId')
  async deep(@Req() req: any, @Param('recordId') recordId: string) {
    return this.reportService.getDeep(Number(recordId), req.user.userId)
  }

  /** 解锁深度报告（支付成功后调用） */
  @Post('unlock/:recordId')
  async unlock(@Req() req: any, @Param('recordId') recordId: string) {
    return this.reportService.unlock(Number(recordId), req.user.userId)
  }

  private toDTO(r: Report) {
    return {
      id: r.id,
      recordId: r.recordId,
      reportType: r.reportType,
      content: r.content,
      isLocked: r.isLocked,
      unlockedAt: r.unlockedAt,
      createdAt: r.createdAt
    }
  }
}