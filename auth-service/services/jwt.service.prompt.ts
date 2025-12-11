// src/services/jwt.service.ts
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET_KEY!;
const ACCESS_EXPIRES = '15m';
const REFRESH_EXPIRES = '7d';

export const generateAccessToken = (payload: object) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: ACCESS_EXPIRES });

export const generateRefreshToken = (payload: object) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: REFRESH_EXPIRES });

export const verifyToken = (token: string) => jwt.verify(token, JWT_SECRET);