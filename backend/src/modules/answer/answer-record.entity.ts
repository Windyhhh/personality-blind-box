import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'

/** 答题记录表（核心）—— 答案快照，保证历史结果不因改题而错乱 */
@Entity('answer_record')
export class AnswerRecord {
  @PrimaryGeneratedColumn()
  id: number

  @Index()
  @Column({ type: 'bigint', comment: '用户ID' })
  userId: number

  @Index()
  @Column({ type: 'bigint', comment: '量表ID' })
  quizId: number

  /** 1选项 2AI */
  @Column({ type: 'tinyint', default: 1, comment: '模式' })
  mode: number

  /** 0进行中 1已提交 2放弃 */
  @Column({ type: 'tinyint', default: 0, comment: '状态' })
  status: number

  /** 答案快照：{"qId": {"optionIds":[1,2], "text":"..."}} */
  @Column({ type: 'simple-json', nullable: true, comment: '原始作答快照' })
  answers: Record<string, any> | null

  /** 维度得分：{"openness":{"raw":18,"pct":72}} */
  @Column({ type: 'simple-json', nullable: true, comment: '维度得分' })
  dimensionScores: Record<string, { raw: number; pct: number }> | null

  /** 类型结果（16型/动物/学院等）：{"type":"ENFP","label":"..."} */
  @Column({ type: 'simple-json', nullable: true, comment: '类型结果' })
  typeResult: Record<string, any> | null

  /** 报告摘要（免费层） */
  @Column({ type: 'text', nullable: true, comment: '报告摘要' })
  resultSummary: string | null

  /** ⚠️ 0无 1高危（触发热线提示） */
  @Column({ type: 'tinyint', default: 0, comment: '高危标记' })
  riskFlag: number

  @Column({ type: 'int', default: 0, comment: '用时(秒)' })
  durationSec: number

  /** 好友邀请/分享落地 token */
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 64, nullable: true, comment: '分享token' })
  shareToken: string | null

  @Column({ type: 'datetime', nullable: true, comment: '提交时间' })
  submittedAt: Date | null

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date
}