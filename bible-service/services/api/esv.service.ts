// bible-service/services/api/esv.service.ts
import axios from 'axios';

const ESV_API_KEY = process.env.ESV_API_KEY;
const ESV_BASE = 'https://api.esv.org/v3/passage/text/';

export const fetchFromESV = async (passage: string): Promise<any> => {
  try {
    const response = await axios.get(ESV_BASE, {
      params: {
        q: passage,
        'include-passage-references': false,
        'include-footnotes': false,
        'include-headings': false,
        'include-short-copyright': false,
      },
      headers: {
        Authorization: `Token ${ESV_API_KEY}`,
      },
    });

    const text = response.data.passages[0]?.trim();
    if (!text) return null;

    return {
      reference: passage.toUpperCase(),
      text,
      translation: 'ESV',
    };
  } catch (error) {
    console.error('ESV API Error:', error);
    return null;
  }
};