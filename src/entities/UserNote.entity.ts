// src/entities/UserNote.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Dream } from './Dream.entity';
import { User } from './User.entity';

@Entity('user_notes')
export class UserNote {
  @PrimaryGeneratedColumn('uuid')
  note_id!: string;

  @Column('uuid')
  dream_id!: string;

  @Column('uuid')
  user_id!: string;

  @Column({ type: 'text' })
  note_text!: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at!: Date;

  @ManyToOne(() => Dream, dream => dream.notes, { onDelete: 'CASCADE' })
  dream!: Dream;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user!: User;
}