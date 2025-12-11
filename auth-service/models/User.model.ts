// src/models/User.model.ts
import { Prisma } from '@prisma/client';

export const userSelect = {
  id: true,
  email: true,
  name: true,
  avatar: true,
  role: true,
  isVerified: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.UserSelect;

export type UserSafe = Prisma.UserGetPayload<{ select: typeof userSelect }>;

export type UserWithPassword = UserSafe & {
  passwordHash: string | null;
  passwordResetToken?: string | null;
  passwordResetExpires?: Date | null;
};