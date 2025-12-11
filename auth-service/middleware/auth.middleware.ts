// src/middleware/auth.middleware.ts
import { NextFunction, Response } from 'express';
import { AuthRequest } from '../types';
import { verifyToken } from '../services/jwt.service';

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyToken(token) as { id: string; email: string; role: string };
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};