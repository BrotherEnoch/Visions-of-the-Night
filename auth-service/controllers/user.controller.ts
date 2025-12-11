// src/controllers/user.controller.ts
import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../types';
import { hashPassword } from '../utils/crypto';

const prisma = new PrismaClient();

export const getProfile = async (req: AuthRequest, res: Response) => {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });

  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { id: true, email: true, name: true, avatar: true, role: true, isVerified: true, createdAt: true },
  });

  res.json({ user });
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });

  const { name, avatar } = req.body;

  const updated = await prisma.user.update({
    where: { id: req.user.id },
    data: { name, avatar },
    select: { id: true, email: true, name: true, avatar: true, role: true },
  });

  res.json({ message: 'Profile updated', user: updated });
};

export const changePassword = async (req: AuthRequest, res: Response) => {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });

  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword || newPassword.length < 8) {
    return res.status(400).json({ message: 'Invalid password data' });
  }

  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user?.passwordHash) return res.status(400).json({ message: 'Cannot change password' });

  const isValid = await require('../utils/crypto').comparePassword(currentPassword, user.passwordHash);
  if (!isValid) return res.status(401).json({ message: 'Current password is incorrect' });

  const passwordHash = await hashPassword(newPassword);

  await prisma.user.update({
    where: { id: req.user.id },
    data: { passwordHash },
  });

  res.json({ message: 'Password changed successfully' });
};

export const deleteAccount = async (req: AuthRequest, res: Response) => {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });

  await prisma.user.delete({ where: { id: req.user.id } });

  res.clearCookie('refreshToken');
  res.json({ message: 'Account deleted permanently' });
};