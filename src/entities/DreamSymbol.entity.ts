// src/entities/DreamSymbol.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Unique } from 'typeorm';
import { Dream } from './Dream.entity';
import { Symbol } from './Symbol.entity';

@Entity('dream_symbols')
@Unique(['dream_id', 'symbol_id'])
export class DreamSymbol {
  @PrimaryGeneratedColumn('uuid')
  dream_symbol_id!: string;

  @Column('uuid')
  dream_id!: string;

  @Column('uuid')
  symbol_id!: string;

  @Column({ type: 'integer', default: 1 })
  occurrence_count!: number;

  @Column({ type: 'varchar', length: 20, nullable: true })
  prominence_level!: string | null;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @ManyToOne(() => Dream, dream => dream.symbols, { onDelete: 'CASCADE' })
  dream!: Dream;

  @ManyToOne(() => Symbol, symbol => symbol.dreamLinks, { onDelete: 'CASCADE' })
  symbol!: Symbol;
}