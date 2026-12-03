import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn
} from 'typeorm'

/** 报告表（免费摘要 + 付费深度报告） */
@Entity('report')
export class Report {
  @PrimaryGeneratedColumn()
  id: number

  @Index()
  @Column({ type: 'bigint', comment: '答题记录ID' })
  recordId: number

  @Index()
  @Column({ type: 'bigint', comment: '用户ID' })
  userId: number

  @Column({ type: 'bigint', comment: '量表ID' })
  quizId: number

  /** 1免费摘要 2深度报告 */
  @Column({ type: 'tinyint', default: 1, comment: '报告类型' })
  reportType: number

  /** 报告块数据（渲染引擎）：[{type:"hero",...},{type:"radar",...}] */
  @Column({ type: 'simple-json', comment: '报告内容(块)' })
  content: Array<Record<string, any>>

  /** 付费报告是否未解锁 */
  @Column({ type: 'tinyint', default: 0, comment: '是否锁定' })
  isLocked: boolean

  @Column({ type: 'datetime', nullable: true, comment: '解锁时间' })
  unlockedAt: Date | null

  @Column({ type: 'int', default: 0, comment: '阅读次数' })
  viewCount: number

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date
}