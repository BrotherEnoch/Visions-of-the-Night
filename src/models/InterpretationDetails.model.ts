// src/models/InterpretationDetails.model.ts
@modelOptions({ schemaOptions: { timestamps: true } })
export class BiblicalConnection {
  @prop({ required: true })
  verse!: string;

  @prop({ required: true })
  explanation!: string;

  @prop({ type: Number, min: 0, max: 1 })
  relevance!: number;
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class SymbolAnalysis {
  @prop({ required: true })
  symbol!: string;

  @prop({ required: true })
  occurrences!: number;

  @prop({ type: () => [BiblicalConnection] })
  biblicalConnections?: BiblicalConnection[];

  @prop()
  psychologicalMeaning?: string;

  @prop()
  culturalContext?: string;
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class Perspective {
  @prop({ required: true, enum: ['literal', 'symbolic', 'prophetic', 'psychological'] })
  type!: string;

  @prop({ required: true })
  analysis!: string;

  @prop({ type: () => [String] })
  keyPoints?: string[];

  @prop({ type: () => [String] })
  warnings?: string[];

  @prop({ type: () => [String] })
  encouragements?: string[];

  @prop({ type: () => [String] })
  actionItems?: string[];
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class InterpretationDetails {
  @prop({ required: true })
  interpretationId!: string; // references PostgreSQL

  @prop({ required: true })
  dreamId!: string;

  @prop({ type: () => [Perspective], default: [] })
  perspectives!: Perspective[];

  @prop({ type: () => [SymbolAnalysis], default: [] })
  symbolAnalysis!: SymbolAnalysis[];

  @prop({
    mainThemes: [String],
    subThemes: [String],
    spiritualSignificance: String,
    practicalApplication: String,
  })
  thematicAnalysis!: {
    mainThemes: string[];
    subThemes: string[];
    spiritualSignificance?: string;
    practicalApplication?: string;
  };

  @prop({
    model: String,
    promptVersion: String,
    temperature: Number,
    tokens: Number,
    processingTime: Number,
  })
  aiMetadata!: {
    model: string;
    promptVersion: string;
    temperature: number;
    tokens: number;
    processingTime: number;
  };
}

export const InterpretationDetailsModel = getModelForClass(InterpretationDetails);