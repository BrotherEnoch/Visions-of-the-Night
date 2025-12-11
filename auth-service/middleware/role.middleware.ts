// src/middleware/role.middleware.ts
import { NextFunction, Response } from 'express';
import { AuthRequest, Role } from '../types';

export const restrictTo = (...roles: Role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role as Role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};