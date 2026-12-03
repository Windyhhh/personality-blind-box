import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'

/**
 * 题目表
 * 题型（qtype）采用字符串枚举（对齐 heyform 最佳实践，可读性/可扩展性优于数字）：
 *  - single_choice  单选
 *  - multi_choice   多选
 *  - text           文本（AI 模式）
 *  - rating         评分（1~5 星/心/表情）
 *  - opinion_scale  量表（左右标签，如 Likert5）
 *  - image_choice   图片选择（视觉系）
 *  - slider         滑块
 *  - ai_dialogue    AI 对话（P1）
 */
@Entity('question')
export class Question {
  @PrimaryGeneratedColumn()
  id: number

  @Index()
  @Column({ type: 'bigint', comment: '量表ID' })
  quizId: number

  @Column({ type: 'text', comment: '题目内容' })
  content: string

  /** single_choice / multi_choice / text / rating / opinion_scale / image_choice / slider / ai_dialogue */
  @Index()
  @Column({ type: 'varchar', length: 32, default: 'single_choice', comment: '题型' })
  qtype: string

  /** 绑定维度（AI 题可空） */
  @Column({ type: 'varchar', length: 32, nullable: true, comment: '维度编码' })
  dimensionCode: string | null

  /** 各题型的扩展配置（Rating 的 shape、量表标签等） */
  @Column({ type: 'simple-json', nullable: true, comment: '题型配置' })
  properties: Record<string, any> | null

  /** ⚠️ 敏感题标记（高危筛查） */
  @Column({ type: 'tinyint', default: 0, comment: '是否敏感题' })
  isSensitive: boolean

  @Column({ type: 'int', default: 0, comment: '排序' })
  sortOrder: number

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date
}