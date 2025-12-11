// src/types/index.ts
import { Request } from 'express';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export type Role = 'USER' | 'ADMIN';