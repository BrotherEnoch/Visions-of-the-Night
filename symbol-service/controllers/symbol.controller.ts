// symbol-service/controllers/symbol.controller.ts
import { Request, Response } from 'express';
import { SymbolModel } from '../models/Symbol.model.ts';
import { CategoryModel } from '../models/Category.model.ts';
import * as searchService from '../services/search.service.ts';
import * as recommendationService from '../services/recommendation.service.ts';
import * as vectorService from '../services/vector.service.ts';

export const createSymbol = async (req: Request, res: Response) => {
  try {
    const symbol = new SymbolModel(req.body);
    await symbol.save();

    // Update category counts
    if (symbol.categories?.length) {
      await CategoryModel.updateMany(
        { _id: { $in: symbol.categories } },
        { $inc: { symbolCount: 1 } }
      );
    }

    res.status(201).json(symbol);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getSymbolBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const symbol = await SymbolModel.findOneAndUpdate(
      { slug },
      { $inc: { searchCount: 1 } },
      { new: true }
    ).populate('categories');

    if (!symbol) return res.status(404).json({ message: 'Symbol not found' });
    res.json(symbol);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const searchSymbols = async (req: Request, res: Response) => {
  try {
    const { q, category, page = 1, limit = 20 } = req.query as any;
    const result = await searchService.searchSymbols({
      query: q,
      category,
      page: Number(page),
      limit: Number(limit),
    });
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const semanticSearch = async (req: Request, res: Response) => {
  try {
    const { query, limit = 10 } = req.body;
    const results = await vectorService.semanticSearch(query, Number(limit));
    res.json(results);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getRecommendations = async (req: Request, res: Response) => {
  try {
    const { symbolId } = req.params;
    const recommendations = await recommendationService.getRelatedSymbols(symbolId);
    res.json(recommendations);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllSymbols = async (_req: Request, res: Response) => {
  try {
    const symbols = await SymbolModel.find().select('name slug description categories').populate('categories', 'name slug');
    res.json(symbols);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};