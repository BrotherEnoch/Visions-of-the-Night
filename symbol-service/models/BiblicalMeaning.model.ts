// symbol-service/models/BiblicalMeaning.model.ts

import {
  prop,
  modelOptions,
  DocumentType,
  Severity,
  getModelForClass,
} from '@typegoose/typegoose';
import { Types } from 'mongoose';

/**
 * Represents a single biblical reference/meaning attached to a dream symbol
 * Used as a subdocument inside Symbol.biblicalMeanings[]
 */
@modelOptions({
  options: { allowMixed: Severity.ALLOW },
  schemaOptions: {
    toJSON: { virtuals: true, versionKey: false },
    toObject: { virtuals: true, versionKey: false },
  },
})
export class BiblicalMeaning {
  // Required fields
  @prop({ required: true, trim: true })
  verse!: string; // e.g. "Genesis 40:12" or "Revelation 21:18"

  @prop({ required: true })
  text!: string; // The actual scripture quote

  // Optional structured breakdown (helps with search & display)
  @prop({ trim: true })
  book?: string;

  @prop()
  chapter?: number;

  @prop()
  verseStart?: number;

  @prop()
  verseEnd?: number;

  // Optional commentary or interpretation specific to dream symbolism
  @prop()
  interpretation?: string;

  // Tags for filtering (e.g., "positive", "warning", "prophetic")
  @prop({ type: () => [String], default: [] })
  tags!: Types.Array<string>;

  // For ordering in UI
  @prop({ default: 0 })
  order?: number;

  // Timestamps for the meaning itself (useful for auditing)
  public createdAt?: Date;
  public updatedAt?: Date;
}

// If you only ever embed this in Symbol, you don't need a separate model.
// But if you want the option to query BiblicalMeaning directly, export the model:
export const BiblicalMeaningModel =
  getModelForClass<typeof BiblicalMeaning>(BiblicalMeaning);