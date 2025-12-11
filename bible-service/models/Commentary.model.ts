// bible-service/models/Commentary.model.ts
import { prop, getModelForClass, modelOptions } from '@typegoose/typegoose';

@modelOptions({ schemaOptions: { timestamps: true } })
export class Commentary {
  @prop({ required: true })
  reference!: string;

  @prop({ required: true })
  source!: string; // e.g., "Matthew Henry", "Enduring Word", "Spurgeon"

  @prop({ required: true })
  author!: string;

  @prop({ required: true })
  content!: string;

  @prop({ type: () => [String], default: [] })
  tags!: string[]; // e.g., ["dreams", "prophecy", "symbolism"]
}

export const CommentaryModel = getModelForClass(Commentary);