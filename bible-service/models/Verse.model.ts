// bible-service/models/Verse.model.ts
import { prop, getModelForClass, modelOptions, index } from '@typegoose/typegoose';

@index({ text: 'text' })
@modelOptions({ schemaOptions: { timestamps: true } })
export class Verse {
  @prop({ required: true, index: true })
  reference!: string; // e.g., "John 3:16"

  @prop({ required: true })
  book!: string;

  @prop({ required: true })
  chapter!: number;

  @prop({ required: true })
  verse!: number;

  @prop({ required: true })
  text!: string;

  @prop({ required: true, enum: ['KJV', 'ESV', 'NIV', 'NASB', 'NKJV'] })
  translation!: string;

  @prop({ default: 0 })
  lookupCount!: number;
}

export const VerseModel = getModelForClass(Verse);