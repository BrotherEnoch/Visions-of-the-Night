// interpretation-service/controllers/interpretation.controller.ts
import { Request, Response } from 'express';
import { HybridService } from '../services/hybrid.service';
import { PromptBuilder } from '../services/ai/prompt.builder';

export class InterpretationController {
  static async generate(req: Request, res: Response) {
    const { dreamId, dreamText, context } = req.body;
    const userId = (req as any).user.id;

    const prompt = PromptBuilder.build(dreamText, context);
    const result = await HybridService.generateInterpretation(prompt, userId, dreamId);

    res.json({
      success: true,
      interpretation: result.interpretation,
      symbols: result.symbols,
      scriptures: result.scriptures,
      confidence: result.confidence,
    });
  }

  static async regenerate(req: Request, res: Response) {
    const { interpretationId } = req.params;
    const result = await HybridService.regenerate(interpretationId);
    res.json({ success: true, interpretation: result });
  }
}