// src/controllers/password.controller.ts
import { Request, Response } from 'express';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';
import { hashPassword } from '../utils/crypto';
import { sendPasswordResetEmail } from '../services/email.service';

const prisma = new PrismaClient();

const emailSchema = z.string().email();

export const forgotPassword = async (req: Request, res: Response) => {
  const { success, data } = emailSchema.safeParse(req.body.email);
  if (!success) return res.status(400).json({ message: 'Valid email required' });

  const user = await prisma.user.findUnique({ where: { email: data } });
  if (!user) return res.status(200).json({ message: 'If email exists, reset link sent' }); // security

  const resetToken = crypto.randomBytes(32).toString('hex');
  const hashedTokenHash = await hashPassword(resetToken);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordResetToken: hashedTokenHash,
      passwordResetExpires: new Date(Date.now() + 3600000), // 1 hour
    },
  });

  const resetUrl = `${process.env.APP_URL}/reset-password?token=${resetToken}&email=${encodeURIComponent(user.email)}`;

  await sendPasswordResetEmail(user.email, resetUrl);

  res.json({ message: 'Password reset email sent' });
};

export const resetPassword = async (req: Request, res: Response) => {
  const { token, email, password } = req.body;
  if (!token || !email || !password || password.length < 8) {
    return res.status(400).json({ message: 'Invalid request' });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.passwordResetToken || !user.passwordResetExpires) {
    return res.status(400).json({ message: 'Invalid or expired token' });
  }

  if (user.passwordResetExpires < new Date()) {
    return res.status(400).json({ message: 'Token expired' });
  }

  const isValid = await require('../utils/crypto').comparePassword(token, user.passwordResetToken);
  if (!isValid) return res.status(400).json({ message: 'Invalid token' });

  const passwordHash = await hashPassword(password);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash,
      passwordResetToken: null,
      passwordResetExpires: null,
    },
  });

  // Optional: delete all refresh tokens
  await prisma.refreshToken.deleteMany({ where: { userId: user.id } });

  res.json({ message: 'Password reset successful' });
};