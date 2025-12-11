// src/entities/BiblicalReference.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Interpretation } from './Interpretation.entity';

@Entity('biblical_references')
export class BiblicalReference {
  @PrimaryGeneratedColumn('uuid')
  reference_id!: string;

  @Column('uuid')
  interpretation_id!: string;

  @Column({ type: 'varchar', length: 50 })
  book!: string;

  @Column({ type: 'integer' })
  chapter!: number;

  @Column({ type: 'integer' })
  verse_start!: number;

  @Column({ type: 'integer', nullable: true })
  verse_end!: number | null;

  @Column({ type: 'text', nullable: true })
  verse_text!: string | null;

  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  relevance_score!: number | null;

  @Column({ type: 'text', nullable: true })
  context_explanation!: string | null;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @ManyToOne(() => Interpretation, interp => interp.biblicalReferences, { onDelete: 'CASCADE' })
  interpretation!: Interpretation;
}