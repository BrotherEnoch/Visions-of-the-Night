// src/entities/Symbol.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { DreamSymbol } from './DreamSymbol.entity';

@Entity('symbols')
export class Symbol {
  @PrimaryGeneratedColumn('uuid')
  symbol_id!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  symbol_name!: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  category!: string | null;

  @Column({ type: 'text', nullable: true })
  biblical_meaning!: string | null;

  @Column({ type: 'jsonb', nullable: true })
  scripture_references!: any | null;

  @Column({ type: 'text', nullable: true })
  cultural_context!: string | null;

  @Column({ type: 'text', nullable: true })
  psychological_meaning!: string | null;

  @Column({ type: 'text', nullable: true })
  image_url!: string | null;

  @Column({ type: 'integer', default: 0 })
  usage_count!: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at!: Date;

  @OneToMany(() => DreamSymbol, ds => ds.symbol)
  dreamLinks!: DreamSymbol[];
}