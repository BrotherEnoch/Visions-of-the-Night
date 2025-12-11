// symbol-service/services/vector.service.ts
import { SymbolModel } from '../models/Symbol.model.ts';
import { openai } from '../../config/openai.ts'; // assuming you have OpenAI configured

export const generateEmbedding = async (text: string): Promise<number[]> => {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-large',
    input: text,
  });
  return response.data[0].embedding;
};

export const semanticSearch = async (query: string, limit = 10) => {
  const queryEmbedding = await generateEmbedding(query);

  const results = await SymbolModel.aggregate([
    {
      $vectorSearch: {
        index: 'symbol_vector_index', // Make sure this index exists in MongoDB Atlas
        path: 'embedding',
        queryVector: queryEmbedding,
        limit,
      },
    },
    {
      $project: {
        name: 1,
        slug: 1,
        description: 1,
        categories: 1,
        score: { $meta: 'vectorSearchScore' },
      },
    },
  ]);

  return results;
};