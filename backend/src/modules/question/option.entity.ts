import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'

/**
 * 选项表（含计分规则 JSON）
 * value: 选项的显示值/标识（如 '5'、'A'），用于前端渲染与逻辑判断
 * scores: 计分规则 {"openness": 3, "E": -1}，支持多维、反向（负值）
 */
@Entity('option')
export class Option {
  @PrimaryGeneratedColumn()
  id: number

  @Index()
  @Column({ type: 'bigint', comment: '题目ID' })
  questionId: number

  @Column({ type: 'varchar', length: 255, comment: '选项文案' })
  content: string

  /** 选项值（如 '5'/'A'，可空则用 id） */
  @Column({ type: 'varchar', length: 64, nullable: true, comment: '选项值' })
  value: string | null

  /** 计分规则：{"openness":3,"E":-1} 支持多维、反向（负值） */
  @Column({ type: 'simple-json', comment: '计分规则' })
  scores: Record<string, number>

  @Column({ type: 'int', default: 0, comment: '排序' })
  sortOrder: number

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date
}