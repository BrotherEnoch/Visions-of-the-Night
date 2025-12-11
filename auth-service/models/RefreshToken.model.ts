// src/models/RefreshToken.model.ts
import { Prisma } from '@prisma/client';

export const refreshTokenSelect = {
  id: true,
  userId: true,
  token: true,
  expiresAt: true,
  createdAt: true,
  user: {
    select: {
      id: true,
      email: true,
      role: true,
    },
  },
} satisfies Prisma.RefreshTokenSelect;

export type RefreshTokenSafe = Prisma.RefreshTokenGetPayload<{ select: typeof refreshTokenSelect }>;

export type RefreshTokenCreateInput = {
  userId: string;
  token: string;
  expiresAt: Date;
};
