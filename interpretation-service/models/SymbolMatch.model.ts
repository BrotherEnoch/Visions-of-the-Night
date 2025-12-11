// interpretation-service/models/SymbolMatch.model.ts
export interface SymbolMatch {
  symbol: string;
  occurrences: number;
  relevance: number;
  scriptureRefs: string[];
  explanation: string;
}
