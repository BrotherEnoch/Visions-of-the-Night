// dream-service/controllers/voice.controller.ts
import { Response } from 'express';
import { AuthRequest } from '../types';
import { uploadDreamAudio } from '../services/storage.service';
import { transcribeAudio } from '../services/transcription.service';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const uploadVoiceDream = async (req: AuthRequest, res: Response) => {
  if (!req.file) return res.status(400).json({ message: 'No audio file' });
  if (!req.user) return res.status(401);

  try {
    const { url } = await uploadDreamAudio(req.file, 'temp');

    const transcription = await transcribeAudio(url);

    const dream = await prisma.dream.create({
      data: {
        userId: req.user.id,
        description: transcription,
        inputMethod: 'VOICE',
        status: 'DRAFT',
        media: {
          create: {
            type: 'AUDIO',
            url,
            filename: req.file.originalname,
            duration: 0, // could extract from metadata
          },
        },
      },
      include: { media: true },
    });

    res.json({ dream, transcription });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};