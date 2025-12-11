// src/entities/User.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, Index } from 'typeorm';
import { UserPreferences } from './UserPreferences.entity';
import { Dream } from './Dream.entity';
import { Subscription } from './Subscription.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  user_id!: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255 })
  email!: string;

  @Column({ type: 'varchar', length: 255 })
  password_hash!: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  first_name!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  last_name!: string | null;

  @Column({ type: 'text', nullable: true })
  profile_image_url!: string | null;

  @Column({ type: 'varchar', length: 50, default: 'free' })
  subscription_tier!: string;

  @Column({ type: 'boolean', default: false })
  is_email_verified!: boolean;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at!: Date;

  @Column({ type: 'timestamp', nullable: true })
  last_login!: Date | null;

  @Column({ type: 'varchar', length: 20, default: 'active' })
  status!: string;

  // Relations
  @OneToOne(() => UserPreferences, pref => pref.user)
  preferences!: UserPreferences;

  @OneToMany(() => Dream, dream => dream.user)
  dreams!: Dream[];

  @OneToMany(() => Subscription, sub => sub.user)
  subscriptions!: Subscription[];
}