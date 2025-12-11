// dream-service/routes/dream.routes.ts
import { Router } from 'express';
import multer from 'multer';
import { protect } from '../middleware/auth.middleware';
import {
  createDream,
  getMyDreams,
} from '../controllers/dream.controller';
import { uploadVoiceDream } from '../controllers/voice.controller';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(protect);

router.post('/', createDream);
router.get('/', getMyDreams);
router.post('/voice', upload.single('audio'), uploadVoiceDream);

export default router;