// dream-service/services/preprocessing.service.ts
const SYMBOL_KEYWORDS = ['water', 'fire', 'flying', 'teeth', 'snake', 'ladder', 'mountain', 'house', 'baby', 'death', 'wedding'];

export const extractSymbols = (text: string): string[] => {
  const lower = text.toLowerCase();
  return SYMBOL_KEYWORDS.filter(symbol => lower.includes(symbol));
};

export const cleanDreamText = (text: string): string => {
  return text
    .replace(/\s+/g, ' ')
    .replace(/[^\w\s,.!?-]/g, '')
    .trim();
};