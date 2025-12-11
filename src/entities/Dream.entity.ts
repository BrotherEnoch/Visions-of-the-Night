// src/entities/Dream.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, Index } from 'typeorm';
import { User } from './User.entity';
import { Interpretation } from './Interpretation.entity';
import { DreamSymbol } from './DreamSymbol.entity';
import { UserNote } from './UserNote.entity';

@Entity('dreams')
@Index('idx_dreams_user_id', ['user_id'])
@Index('idx_dreams_status', ['status'])
@Index('idx_dreams_date', ['dream_date'])
export class Dream {
  @PrimaryGeneratedColumn('uuid')
  dream_id!: string;

  @Column('uuid')
  user_id!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  title!: string | null;

  @Column({ type: 'text' })
  description!: string;

  @Column({ type: 'date', nullable: true })
  dream_date!: string | null;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  entry_date!: Date;

  @Column({ type: 'varchar', length: 20, default: 'text' })
  input_method!: string;

  @Column({ type: 'text', nullable: true })
  audio_url!: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  transcription_status!: string | null;

  @Column({ type: 'text', array: true, default: '{}' })
  emotional_context!: string[];

  @Column({ type: 'text', nullable: true })
  life_situation!: string | null;

  @Column({ type: 'boolean', default: false })
  recurring!: boolean;

  @Column({ type: 'varchar', length: 20, default: 'pending' })
  status!: string;

  @Column({ type: 'varchar', length: 20, default: 'private' })
  privacy!: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at!: Date;

  // Relations
  @ManyToOne(() => User, user => user.dreams, { onDelete: 'CASCADE' })
  user!: User;

  @OneToMany(() => Interpretation, interp => interp.dream)
  interpretations!: Interpretation[];

  @OneToMany(() => DreamSymbol, ds => ds.dream)
  symbols!: DreamSymbol[];

  @OneToMany(() => UserNote, note => note.dream)
  notes!: UserNote[];
}