// src/models/SymbolLibrary.model.ts
@modelOptions({ schemaOptions: { timestamps: true } })
export class ScriptureRef {
  @prop({ required: true })
  book!: string;

  @prop({ required: true })
  chapter!: number;

  @prop({ required: true })
  verse!: string;

  @prop()
  text?: string;

  @prop()
  context?: string;
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class SymbolLibrary {
  @prop({ required: true })
  symbolId!: string; // matches PostgreSQL symbols.symbol_id

  @prop({ required: true })
  name!: string;

  @prop({ type: () => [String] })
  aliases?: string[];

  @prop()
  category?: string;

  @prop({
    overview: String,
    positiveAspects: [String],
    negativeAspects: [String],
    scriptureReferences: [ScriptureRef],
  })
  detailedMeanings!: {
    biblical: {
      overview?: string;
      positiveAspects?: string[];
      negativeAspects?: string[];
      scriptureReferences?: ScriptureRef[];
    };
    cultural?: {
      historical?: string;
      modern?: string;
      regional?: Record<string, string>;
    };
    psychological?: {
      jungian?: string;
      freudian?: string;
      modern?: string;
    };
  };

  @prop({ type: () => [String] })
  relatedSymbols?: string[];

  @prop({ type: () => [String] })
  visualRepresentations?: string[];

  @prop({ type: () => [String] })
  usageExamples?: string[];
}

export const SymbolLibraryModel = getModelForClass(SymbolLibrary);