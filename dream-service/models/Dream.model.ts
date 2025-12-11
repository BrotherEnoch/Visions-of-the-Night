// dream-service/models/Dream.model.ts
import { Prisma } from '@prisma/client';

export const dreamSelect = {
  id: true,
  title: true,
  description: true,
  dreamDate: true,
  entryDate: true,
  inputMethod: true,
  emotionalTone: true,
  recurring: true,
  isPublic: true,
  status: true,
  context: true,
  media: {
    select: { id: true, type: true, url: true, duration: true },
  },
} satisfies Prisma.DreamSelect;

export type DreamWithContext = Prisma.DreamGetPayload<{
  select: typeof dreamSelect;
}>;