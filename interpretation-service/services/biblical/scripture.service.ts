// interpretation-service/services/biblical/scripture.service.ts
const ESV_API_KEY = process.env.ESV_API_KEY;
const ESV_URL = 'https://api.esv.org/v3/passage/text/';

export class ScriptureService {
  static async fetchVerse(reference: string): Promise<string> {
    const res = await fetch(`${ESV_URL}?q=${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Token ${ESV_API_KEY}` },
    });
    const data = await res.json();
    return data.passages?.[0] || reference;
  }
}