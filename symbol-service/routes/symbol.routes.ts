// symbol-service/routes/symbol.routes.ts
import { Router } from 'express';
import {
  createSymbol,
  getSymbolBySlug,
  searchSymbols,
  semanticSearch,
  getRecommendations,
  getAllSymbols,
} from '../controllers/symbol.controller.ts';

const router = Router();

router.post('/', createSymbol);
router.get('/', getAllSymbols);
router.get('/search', searchSymbols);
router.post('/semantic-search', semanticSearch);
router.get('/:slug', getSymbolBySlug);
router.get('/:symbolId/recommendations', getRecommendations);

export default router;