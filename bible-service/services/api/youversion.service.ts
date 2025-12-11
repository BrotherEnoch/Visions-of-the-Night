// bible-service/services/api/youversion.service.ts
import axios from 'axios';

const YOUVERSION_BASE = 'https://api.youversion.com/v1';

export const searchYouVersion = async (query: string, version = '111') => {
  // version 111 = NIV, 59 = ESV, 1 = KJV
  try {
    const { data } = await axios.get(`${YOUVERSION_BASE}/verses/search`, {
      params: { q: query, version },
      headers: { 'Accept': 'application/json' },
    });
    return data;
  } catch (error) {
    console.error('YouVersion API error:', error);
    return null;
  }
};