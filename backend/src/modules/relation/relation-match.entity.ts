import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'

/** 双人匹配表（P1） */
@Entity('relation_match')
export class RelationMatch {
  @PrimaryGeneratedColumn()
  id: number

  @Index()
  @Column({ type: 'bigint', comment: '量表ID' })
  quizId: number

  @Column({ type: 'bigint', comment: 'A方答题记录ID' })
  recordAId: number

  @Column({ type: 'bigint', nullable: true, comment: 'B方答题记录ID' })
  recordBId: number | null

  @Column({ type: 'bigint', comment: 'A方用户ID' })
  userAId: number

  @Column({ type: 'bigint', nullable: true, comment: 'B方用户ID' })
  userBId: number | null

  /** 兼容度 0~100 */
  @Column({ type: 'int', default: 0, comment: '兼容度' })
  compatScore: number

  /** 三维报告 + 雷达对比：{romance,friendship,workplace,radarA,radarB} */
  @Column({ type: 'simple-json', nullable: true, comment: '匹配详情' })
  detail: Record<string, any> | null

  /** 0等待对方 1已匹配 */
  @Column({ type: 'tinyint', default: 0, comment: '状态' })
  status: number

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date
}