import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'

/** 维度表（计分维度 + 区间结论） */
@Entity('dimension')
export class Dimension {
  @PrimaryGeneratedColumn()
  id: number

  @Index()
  @Column({ type: 'bigint', comment: '量表ID' })
  quizId: number

  /** 如 openness / E / psych_age */
  @Column({ type: 'varchar', length: 32, comment: '维度编码' })
  code: string

  @Column({ type: 'varchar', length: 64, comment: '维度名' })
  name: string

  @Column({ type: 'text', nullable: true, comment: '维度说明' })
  description: string | null

  @Column({ type: 'int', default: 0, comment: '原始分下限' })
  minScore: number

  @Column({ type: 'int', default: 0, comment: '原始分上限' })
  maxScore: number

  /** 区间结论：[{"min":0,"max":33,"label":"偏低","summary":"..."}] */
  @Column({ type: 'simple-json', nullable: true, comment: '区间结论' })
  levels: Array<{ min: number; max: number; label: string; summary: string }> | null

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date
}