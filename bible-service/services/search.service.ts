// bible-service/services/search.service.ts
import { VerseModel } from '../models/Verse.model';

interface SearchResult {
  verses: any[];
  total: number;
  page: number;
  pages: number;
}

export const search = async (
  query: string,
  translation: string,
  page = 1,
  limit = 20
): Promise<SearchResult> => {
  const regex = new RegExp(query.trim(), 'i');

  const [total, verses] = await Promise.all([
    VerseModel.countDocuments({ text: regex, translation }),
    VerseModel.find({ text: regex, translation })
      .sort({ book: 1, chapter: 1, verse: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select('reference text book chapter verse'),
  ]);

  return {
    verses,
    total,
    page,
    pages: Math.ceil(total / limit),
  };
};