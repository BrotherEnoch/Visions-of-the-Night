// interpretation-service/routes/interpretation.routes.ts
import { Router } from 'express';
import { InterpretationController } from '../controllers/interpretation.controller';
import { AnalysisController } from '../controllers/analysis.controller';

const router = Router();

router.post('/generate', InterpretationController.generate);
router.post('/regenerate/:id', InterpretationController.regenerate);
router.get('/patterns', AnalysisController.getPatterns);
router.get('/themes', AnalysisController.getThemes);

export default router;