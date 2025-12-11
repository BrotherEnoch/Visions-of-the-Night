// bible-service/controllers/bible.controller.ts
import { Request, Response } from 'express';
import { VerseModel } from '../models/Verse.model';
import * as searchService from '../services/search.service';
import * as translationService from '../services/translation.service';

export const getVerse = async (req: Request, res: Response) => {
  try {
    const { ref, translation = 'ESV' } = req.params;
    const verse = await VerseModel.findOneAndUpdate(
      { reference: ref.toUpperCase(), translation },
      { $inc: { lookupCount: 1 } },
      { new: true }
    );

    if (!verse) {
      // Fallback to external API
      const external = await translationService.fetchFromESV(ref);
      if (!external) return res.status(404).json({ message: 'Verse not found' });
      return res.json(external);
    }

    res.json(verse);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const searchVerses = async (req: Request, res: Response) => {
  try {
    const { q, translation = 'ESV', page = 1, limit = 20 } = req.query as any;
    const result = await searchService.search(q, translation, +page, +limit);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getParallel = async (req: Request, res: Response) => {
  try {
    const { ref } = req.params;
    const translations = ['KJV', 'ESV', 'NIV', 'NASB', 'NKJV'];
    const results = await Promise.all(
      translations.map(t => translationService.getVerseInTranslation(ref, t))
    );
    res.json(Object.fromEntries(translations.map((t, i) => [t, results[i]])));
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};