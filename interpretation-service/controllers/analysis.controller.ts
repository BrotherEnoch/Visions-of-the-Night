// interpretation-service/controllers/analysis.controller.ts
import { Request, Response } from 'express';
import { PatternService } from '../services/analysis/pattern.service';
import { ThemeService } from '../services/analysis/theme.service';

export class AnalysisController {
  static async getPatterns(req: Request, res: Response) {
    const userId = (req as any).user.id;
    const patterns = await PatternService.detectRecurringPatterns(userId);
    res.json({ patterns });
  }

  static async getThemes(req: Request, res: Response) {
    const userId = (req as any).user.id;
    const themes = await ThemeService.extractLifeThemes(userId);
    res.json({ themes });
  }
}