// src/entities/UsageAnalytics.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('usage_analytics')
@Index('idx_usage_analytics_user_id', ['user_id'])
@Index('idx_usage_analytics_action', ['action_type'])
export class UsageAnalytics {
  @PrimaryGeneratedColumn('uuid')
  analytics_id!: string;

  @Column('uuid', { nullable: true })
  user_id!: string | null;

  @Column({ type: 'varchar', length: 50 })
  action_type!: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  resource_type!: string | null;

  @Column('uuid', { nullable: true })
  resource_id!: string | null;

  @Column({ type: 'jsonb', nullable: true })
  metadata!: any | null;

  @Column({ type: 'inet', nullable: true })
  ip_address!: string | null;

  @Column({ type: 'text', nullable: true })
  user_agent!: string | null;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;
}