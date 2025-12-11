// src/models/PatternRecognition.model.ts
@modelOptions({ schemaOptions: { timestamps: true } })
export class PatternRecognition {
  @prop({ required: true })
  userId!: string;

  @prop({ required: true, enum: ['recurring_symbol', 'theme', 'timeframe', 'emotional_cycle'] })
  patternType!: string;

  @prop({ required: true })
  identified!: Date;

  @prop({ type: () => [String], required: true })
  dreams!: string[]; // dreamId list

  @prop({
    description: String,
    frequency: Number,
    confidence: { type: Number, min: 0, max: 1 },
    elements: [String],
    progression: [Object],
  })
  pattern!: {
    description: string;
    frequency: number;
    confidence: number;
    elements: string[];
    progression?: any[];
  };

  @prop({
    spiritualSignificance: String,
    suggestedActions: [String],
    biblicalParallels: [String],
  })
  analysis!: {
    spiritualSignificance?: string;
    suggestedActions?: string[];
    biblicalParallels?: string[];
  };
}

export const PatternRecognitionModel = getModelForClass(PatternRecognition);