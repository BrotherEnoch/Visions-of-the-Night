// symbol-service/services/search.service.ts
import { SymbolModel } from '../models/Symbol.model.ts';
import { CategoryModel } from '../models/Category.model.ts';

interface SearchParams {
  query?: string;
  category?: string;
  page: number;
  limit: number;
}

export const searchSymbols = async ({ query, category, page, limit }: SearchParams) => {
  const filter: any = {};

  if (category) {
    const cat = await CategoryModel.findOne({ slug: category });
    if (cat) filter.categories = cat._id;
  }

  if (query) {
    const regex = new RegExp(query, 'i');
    filter.$or = [
      { name: regex },
      { alternativeNames: regex },
      { description: regex },
      { 'biblicalMeanings.text': regex },
    ];
  }

  const total = await SymbolModel.countDocuments(filter);
  const symbols = await SymbolModel.find(filter)
    .populate('categories', 'name slug')
    .sort({ searchCount: -1, createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  return {
    data: symbols,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};
