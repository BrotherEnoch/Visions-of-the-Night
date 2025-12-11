// symbol-service/models/Symbol.model.ts
import { prop, getModelForClass, modelOptions, Severity } from '@typegoose/typegoose';
import { Types } from 'mongoose';

@modelOptions({ options: { allowMixed: Severity.ALLOW } })
export class BiblicalMeaning {
  @prop({ required: true })
  verse!: string;

  @prop({ required: true })
  text!: string;

  @prop()
  book?: string;

  @prop()
  chapter?: number;

  @prop()
  verseStart?: number;

  @prop()
  verseEnd?: number;
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class Symbol {
  @prop({ required: true, unique: true, trim: true })
  name!: string;

  @prop({ required: true })
  slug!: string;

  @prop()
  alternativeNames?: string[];

  @prop({ required: true })
  description!: string;

  @prop()
  culturalContext?: string;

  @prop({ type: () => [String], default: [] })
  categories!: Types.Array<string>;

  @prop({ type: () => [BiblicalMeaning], default: [] })
  biblicalMeanings!: Types.Array<BiblicalMeaning>;

  @prop({ default: 0 })
  searchCount!: number;

  @prop()
  embedding?: number[]; // For vector search (1536-dim typically)
}

export const SymbolModel = getModelForClass(Symbol);