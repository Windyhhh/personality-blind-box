import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'

/** 用户表 */
@Entity('user')
export class User {
  @PrimaryGeneratedColumn()
  id: number

  /** 微信 openid（唯一） */
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 64, comment: '微信openid' })
  openid: string

  /** 多端打通（可选） */
  @Column({ type: 'varchar', length: 64, nullable: true, comment: '微信unionid' })
  unionid: string | null

  @Column({ type: 'varchar', length: 64, default: '心测用户', comment: '昵称' })
  nickname: string

  @Column({ type: 'varchar', length: 255, nullable: true, comment: '头像' })
  avatarUrl: string | null

  /** 0未知 1男 2女 */
  @Column({ type: 'tinyint', default: 0, comment: '性别' })
  gender: number

  @Column({ type: 'varchar', length: 20, nullable: true, comment: '手机号' })
  phone: string | null

  /** 隐私政策同意时间（合规要求） */
  @Column({ type: 'datetime', nullable: true, comment: '隐私政策同意时间' })
  privacyAgreedAt: Date | null

  /** 0正常 1封禁 */
  @Column({ type: 'tinyint', default: 0, comment: '状态' })
  status: number

  @Column({ type: 'datetime', nullable: true, comment: '最后登录时间' })
  lastLoginAt: Date | null

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date
}