// history-service/routes/history.routes.ts
import { Router } from 'express';
import { addDream, getHistory } from '../controllers/history.controller';
import { getPatterns } from '../controllers/pattern.controller';
import { exportAsPDF, exportAsJSON } from '../controllers/export.controller';
import { authMiddleware } from '../../middleware/auth'; // adjust path

const router = Router();

router.use(authMiddleware);

router.post('/dreams', addDream);
router.get('/dreams', getHistory);
router.get('/patterns', getPatterns);
router.get('/export/pdf', exportAsPDF);
router.get('/export/json', exportAsJSON);

export default router;