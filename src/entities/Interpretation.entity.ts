// src/entities/Interpretation.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Dream } from './Dream.entity';
import { BiblicalReference } from './BiblicalReference.entity';

@Entity('interpretations')
export class Interpretation {
  @PrimaryGeneratedColumn('uuid')
  interpretation_id!: string;

  @Column('uuid')
  dream_id!: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  interpretation_type!: string | null;

  @Column({ type: 'text' })
  interpretation_text!: string;

  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  confidence_score!: number | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  ai_model!: string | null;

  @Column({ type: 'integer', nullable: true })
  processing_time_ms!: number | null;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at!: Date;

  @ManyToOne(() => Dream, dream => dream.interpretations, { onDelete: 'CASCADE' })
  dream!: Dream;

  @OneToMany(() => BiblicalReference, ref => ref.interpretation)
  biblicalReferences!: BiblicalReference[];
}