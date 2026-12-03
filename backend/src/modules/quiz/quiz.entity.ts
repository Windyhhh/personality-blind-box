import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'

/**
 * 测试（量表）表 —— 一个测试 = 一条记录 + 关联题目/选项/维度/匹配模型
 * config: 统一配置（主题/提交文案/选项随机/评分区间等），避免频繁改表
 * aiConfig: AI 配置（开关/prompt/模型）
 * compatConfig: 双人匹配模型配置
 */
@Entity('quiz')
export class Quiz {
  @PrimaryGeneratedColumn()
  id: number

  /** 唯一编码：big5_lite / mbti16 / psych_age / soul_animal ... */
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 32, comment: '测试唯一编码' })
  code: string

  @Column({ type: 'varchar', length: 128, comment: '标题' })
  title: string

  @Column({ type: 'varchar', length: 128, default: '', comment: '副标题' })
  subtitle: string

  @Column({ type: 'text', comment: '简介（含免责声明）' })
  description: string

  @Column({ type: 'varchar', length: 255, nullable: true, comment: '封面图' })
  coverUrl: string | null

  /** personality / relationship / career / ability / fun */
  @Index()
  @Column({ type: 'varchar', length: 32, default: 'fun', comment: '分类' })
  category: string

  /** 选项式 / AI对话式 */
  @Column({ type: 'tinyint', default: 1, comment: '答题模式(1选项 2AI)' })
  questionMode: number

  /** 是否双人匹配量表 */
  @Column({ type: 'tinyint', default: 0, comment: '是否双人' })
  isDyadic: boolean

  @Column({ type: 'tinyint', default: 1, comment: '是否免费' })
  isFree: boolean

  /** 深度报告价格（分），0=免费 */
  @Column({ type: 'int', default: 0, comment: '深度报告价格(分)' })
  priceFen: number

  /** 统一配置（主题/提交文案/评分区间/选项随机等） */
  @Column({ type: 'simple-json', nullable: true, comment: '统一配置' })
  config: Record<string, any> | null

  /** AI 配置（开关/prompt/模型）—— 可扩展性核心：JSON 灵活配置 */
  @Column({ type: 'simple-json', nullable: true, comment: 'AI配置' })
  aiConfig: Record<string, any> | null

  /** 双人匹配模型配置（ocean/mbti_matrix/type_pair_table/agreement_rate/custom） */
  @Column({ type: 'simple-json', nullable: true, comment: '匹配模型配置' })
  compatConfig: Record<string, any> | null

  /** 0草稿 1上架 2下架 */
  @Column({ type: 'tinyint', default: 0, comment: '状态' })
  status: number

  /** 热度（埋点） */
  @Column({ type: 'int', default: 0, comment: '热度' })
  hot: number

  @Column({ type: 'int', default: 0, comment: '排序' })
  sort: number

  @Column({ type: 'varchar', length: 64, nullable: true, comment: '创建人' })
  createdBy: string | null

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date
}