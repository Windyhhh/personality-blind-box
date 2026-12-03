import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'

/** 支付订单表（金额单位：分） */
@Entity('order')
export class Order {
  @PrimaryGeneratedColumn()
  id: number

  /** 业务单号（时间戳+随机） */
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 32, comment: '业务单号' })
  orderNo: string

  @Index()
  @Column({ type: 'bigint', comment: '用户ID' })
  userId: number

  /** 1深度报告 2会员 3测试 */
  @Column({ type: 'tinyint', comment: '商品类型' })
  productType: number

  @Column({ type: 'bigint', nullable: true, comment: '商品ID' })
  productId: number | null

  @Column({ type: 'int', comment: '金额(分)' })
  amountFen: number

  /** 0待支付 1已支付 2已取消 3已退款 */
  @Column({ type: 'tinyint', default: 0, comment: '状态' })
  status: number

  @Column({ type: 'varchar', length: 16, default: 'wechat', comment: '支付渠道' })
  payChannel: string

  @Column({ type: 'varchar', length: 64, nullable: true, comment: '微信支付单号' })
  transactionId: string | null

  @Column({ type: 'datetime', nullable: true, comment: '支付时间' })
  paidAt: Date | null

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date
}