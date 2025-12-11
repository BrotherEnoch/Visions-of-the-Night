// dream-service/models/DreamContext.model.ts
import { Prisma } from '@prisma/client';

export type DreamContextCreateInput = {
  emotions: string[];
  lifeEvents?: string;
  spiritualState?: string;
  recurringThemes: string[];
  notes?: string;
};