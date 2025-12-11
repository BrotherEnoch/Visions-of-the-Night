// interpretation-service/services/biblical/concordance.service.ts
import { ScriptureService } from './scripture.service';
import { retry } from '../../utils/retry.util';

interface ConcordanceEntry {
  symbol: string;
  primaryRefs: string[];
  relatedRefs: string[];
  hebrewGreek?: string;
  strongs?: string;
}

const CONCORDANCE_DB: Record<string, ConcordanceEntry> = {
  water: {
    symbol: 'water',
    primaryRefs: ['John 4:14', 'John 7:37-39', 'Revelation 22:1', 'Exodus 17:6'],
    relatedRefs: ['Psalm 42:1', 'Isaiah 44:3', 'Ezekiel 47:1-12'],
    hebrewGreek: 'mayim (H4325) / hydōr (G5204)',
  },
  fire: {
    symbol: 'fire',
    primaryRefs: ['Hebrews 12:29', 'Acts 2:3-4', 'Exodus 3:2', 'Malachi 3:2-3'],
    relatedRefs: ['Matthew 3:11', 'Luke 3:16', '1 Kings 18:38'],
    hebrewGreek: 'esh (H784) / pyr (G4442)',
  },
  flying: {
    symbol: 'flying',
    primaryRefs: ['Isaiah 40:31', 'Psalm 55:6', 'Revelation 4:7'],
    relatedRefs: ['Daniel 7:4-6', 'Ezekiel 1:5-14'],
  },
  snake: {
    symbol: 'snake',
    primaryRefs: ['Genesis 3:1-15', 'Numbers 21:6-9', 'Revelation 12:9'],
    relatedRefs: ['Matthew 10:16', 'John 3:14-15'],
  },
  ladder: {
    symbol: 'ladder',
    primaryRefs: ['Genesis 28:12'],
    relatedRefs: ['John 1:51'],
  },
  mountain: {
    symbol: 'mountain',
    primaryRefs: ['Exodus 19:16-20', 'Matthew 17:1-9', 'Psalm 121:1'],
    relatedRefs: ['Isaiah 2:2', 'Revelation 21:10'],
  },
  // ... expand to 300+ entries in production
};

export class ConcordanceService {
  private static cache = new Map<string, any>();

  static async lookup(symbol: string): Promise<ConcordanceEntry | null> {
    const key = `concordance:${symbol.toLowerCase()}`;
    const cached = this.cache.get(key);
    if (cached) return cached;

    const entry = CONCORDANCE_DB[symbol.toLowerCase()] || null;

    if (entry) {
      this.cache.set(key, entry);
    }

    return entry;
  }

  static async getVerses(symbol: string): Promise<string[]> {
    const entry = await this.lookup(symbol);
    if (!entry) return [];

    const verses = [...entry.primaryRefs, ...entry.relatedRefs];
    const fetched = await Promise.all(
      verses.map(ref =>
        retry(() => ScriptureService.fetchVerse(ref), 3, 1000)
      )
    );

    return verses.map((ref, i) => `${ref} — ${fetched[i]?.trim() || '[text unavailable]'}`);
  }

  static async enrichSymbol(symbol: string) {
    const entry = await this.lookup(symbol);
    if (!entry) return { symbol, explanation: 'Symbol not found in biblical concordance.' };

    const verses = await this.getVerses(symbol);

    return {
      symbol,
      explanation: `In Scripture, "${symbol}" often represents...`,
      primaryScriptures: entry.primaryRefs,
      verses: verses.slice(0, 3), // top 3
      hebrewGreek: entry.hebrewGreek,
    };
  }
}