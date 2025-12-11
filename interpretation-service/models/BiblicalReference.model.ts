// interpretation-service/models/BiblicalReference.model.ts
export interface BiblicalReference {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  relevance: number;
  context: string;
}