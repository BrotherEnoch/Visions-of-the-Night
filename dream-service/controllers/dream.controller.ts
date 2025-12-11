// dream-service/controllers/dream.controller.ts
import { Response } from 'express';
import { AuthRequest from '../types';
import { PrismaClient } from '@prisma/client';
import { cleanDreamText, extractSymbols } from '../services/preprocessing.service';

const prisma = new PrismaClient();

export const createDream = async (req: AuthRequest, res: Response) => {
  const { title, description, dreamDate, context } = req.body;

  const dream = await prisma.dream.create({
    data: {
      userId: req.user!.id,
      title,
      description: cleanDreamText(description),
      dreamDate: dreamDate ? new Date(dreamDate) : null,
      context: context ? { create: context } : undefined,
    },
    include: { context: true },
  });

  res.status(201).json({ dream });
};

export const getMyDreams = async (req: AuthRequest, res: Response) => {
  const dreams = await prisma.dream.findMany({
    where: { userId: req.user!.id },
    orderBy: { entryDate: 'desc' },
    include: { context: true, media: true },
  });
  res.json({ dreams });
};

// Add updateDream, deleteDream, getDreamById similarly...