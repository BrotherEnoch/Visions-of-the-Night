// src/models/DreamContent.model.ts
import { prop, modelOptions, Ref, DocumentType } from '@typegoose/typegoose';
import { Types } from 'mongoose';

@modelOptions({ schemaOptions: { timestamps: true } })
export class Highlight {
  @prop({ required: true })
  text!: string;

  @prop({ required: true })
  color!: string;

  @prop({ required: true })
  position!: { start: number; end: number };
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class Media {
  @prop({ required: true, enum: ['image', 'audio', 'video'] })
  type!: string;

  @prop({ required: true })
  url!: string;

  @prop()
  thumbnailUrl?: string;

  @prop()
  metadata?: Record<string, any>;
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class DreamContent {
  @prop({ required: true })
  dreamId!: string; // references PostgreSQL dreams.dream_id

  @prop({ required: true })
  userId!: string;

  @prop({ required: true })
  formattedText!: string;

  @prop({ type: () => [Highlight] })
  highlights?: Highlight[];

  @prop({ type: () => [String] })
  tags?: string[];

  @prop({ type: () => [Media] })
  media?: Media[];

  // Deep context
  @prop({
    primary: String,
    intensity: { type: Number, min: 1, max: 10 },
    secondary: [String],
  })
  emotionalState!: {
    primary: string;
    intensity: number;
    secondary: string[];
  };

  @prop({ type: () => [String] })
  environmentalFactors?: string[];

  @prop({ type: () => [String] })
  recentEvents?: string[];

  @prop()
  spiritualState?: string;

  // AI internals (for debugging & improvement)
  @prop()
  aiProcessing?: {
    rawAnalysis?: any;
    intermediateResults?: any[];
    modelVersions?: string[];
  };
}

export const DreamContentModel = getModelForClass(DreamContent);