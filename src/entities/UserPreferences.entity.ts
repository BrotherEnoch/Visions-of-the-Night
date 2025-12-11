// src/entities/UserPreferences.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { User } from './User.entity';

@Entity('user_preferences')
export class UserPreferences {
  @PrimaryGeneratedColumn('uuid')
  preference_id!: string;

  @Column('uuid')
  user_id!: string;

  @Column({ type: 'varchar', length: 20, default: 'light' })
  theme!: string;

  @Column({ type: 'varchar', length: 10, default: 'en' })
  language!: string;

  @Column({ type: 'varchar', length: 50, default: 'NIV' })
  bible_version!: string;

  @Column({ type: 'boolean', default: true })
  notification_enabled!: boolean;

  @Column({ type: 'varchar', length: 20, default: 'private' })
  privacy_level!: string;

  @Column({ type: 'varchar', length: 50, default: 'balanced' })
  interpretation_style!: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at!: Date;

  @OneToOne(() => User, user => user.preferences, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;
}