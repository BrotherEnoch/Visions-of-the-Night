// src/models/Session.model.ts
import { Prisma } from '@prisma/client';

export const sessionSelect = {
  id: true,
  userId: true,
  userAgent: true,
  ip: true,
  expiresAt: true,
  createdAt: true,
  user: {
    select: {
      id: true,
      email: true,
      name: true,
    },
  },
} satisfies Prisma.SessionSelect;

export type SessionSafe = Prisma.SessionGetPayload<{ select: typeof sessionSelect }>;

export type SessionCreateInput = {
  userId: string;
  userAgent?: string | null;
  ip?: string | null;
  expiresAt: Date;
};