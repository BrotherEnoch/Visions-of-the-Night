// symbol-service/services/recommendation.service.ts
import { SymbolModel } from '../models/Symbol.model.ts';
import { Types } from 'mongoose';

export const getRelatedSymbols = async (symbolId: string, limit = 6) => {
  const symbol = await SymbolModel.findById(symbolId);
  if (!symbol) throw new Error('Symbol not found');

  // 1. Same categories
  const categoryMatches = await SymbolModel.find({
    categories: { $in: symbol.categories },
    _id: { $ne: symbol._id },
  })
    .limit(limit * 2)
    .select('name slug description');

  if (categoryMatches.length >= limit) {
    return categoryMatches.slice(0, limit);
  }

  // 2. Fallback: popular symbols
  const popular = await SymbolModel.find({
    _id: { $ne: symbol._id },
  })
    .sort({ searchCount: -1 })
    .limit(limit);

  return [...categoryMatches, ...popular].slice(0, limit);
};