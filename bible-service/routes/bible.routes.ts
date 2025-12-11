// bible-service/routes/bible.routes.ts
import { Router } from 'express';
import { getVerse, searchVerses, getParallel } from '../controllers/bible.controller';

const router = Router();

// Public endpoints (rate-limited in production)
router.get('/verse/:ref', getVerse);
router.get('/verse/:ref/:translation', getVerse);
router.get('/search', searchVerses);
router.get('/parallel/:ref', getParallel);

export default router;