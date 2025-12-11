// bible-service/services/translation.service.ts
import { VerseModel } from '../models/Verse.model';
import { fetchFromESV } from './api/esv.service';

export const getVerseInTranslation = async (ref: string, translation: string) => {
  const cached = await VerseModel.findOne({ reference: ref.toUpperCase(), translation });
  if (cached) return cached;

  // Only ESV is cached from external API
  if (translation === 'ESV') {
    const external = await fetchFromESV(ref);
    if (external) {
      const verse = new VerseModel({
        ...external,
        reference: ref.toUpperCase(),
      });
      await verse.save();
      return verse;
    }
  }

  return null;
};