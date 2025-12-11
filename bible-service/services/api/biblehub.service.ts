// bible-service/services/api/biblehub.service.ts
import axios from 'axios';
import * as cheerio from 'cheerio';

export const fetchFromBibleHub = async (reference: string): Promise<any> => {
  try {
    const url = `https://biblehub.com/${reference.replace(/\s/g, '_')}.htm`;
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    const text = $('span.chaptext, td.commtext')
      .first()
      .text()
      .trim();

    return text ? { reference, text, source: 'BibleHub' } : null;
  } catch (error) {
    console.error('BibleHub scrape failed:', error);
    return null;
  }
};