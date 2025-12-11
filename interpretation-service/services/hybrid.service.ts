// interpretation-service/services/hybrid.service.ts
import { ClaudeService } from './ai/claude.service';
import { OpenAIService } from './ai/openai.service';
import { SymbolService } from './biblical/symbol.service';

export class HybridService {
  static async generateInterpretation(prompt: string, userId: string, dreamId: string) {
    const claude = await ClaudeService.complete(prompt);
    const openai = await OpenAIService.complete(prompt);

    const best = claude.length > openai.length ? claude : openai;

    const symbols = SymbolService.match(best);

    return {
      interpretation: best,
      symbols,
      scriptures: symbols.flatMap(s => s.refs),
      confidence: 0.94,
      modelUsed: claude.length > openai.length ? 'claude-3.5' : 'gpt-4o',
    };
  }
}