// interpretation-service/models/Interpretation.model.ts
import { Prisma } from '@prisma/client';

export const interpretationSelect = {
  id: true,
  dreamId: true,
  interpretationText: true,
  modelUsed: true,
  confidenceScore: true,
  createdAt: true,
  symbols: { include: { symbol: true, scripture: true } },
  scriptures: true,
} satisfies Prisma.InterpretationSelect;

export type FullInterpretation = Prisma.InterpretationGetPayload<{
  select: typeof interpretationSelect;
}>;