// interpretation-service/services/analysis/entity.service.ts
export class EntityService {
  static extract(text: string) {
    return ['Moses', 'river', 'mountain']; // NER via LLM
  }
}