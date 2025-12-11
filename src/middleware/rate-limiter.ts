import { Request, Response, NextFunction } from "express";

export const rateLimiter = (req: Request, res: Response, next: NextFunction) => {
  // Super simple in-memory limiter just to make the server start
  const now = Date.now();
  const window = 60_000; // 1 minute
  const limit = 100;

  if (!(global as any).requests) (global as any).requests = {};

  const ip = req.ip || "unknown";
  const bucket = (global as any).requests[ip] || { count: 0, reset: now };

  if (now - bucket.reset > window) {
    bucket.count = 0;
    bucket.reset = now;
  }

  if (bucket.count >= limit) {
    return res.status(429).json({ error: "Too many requests — the night is watching." });
  }

  bucket.count++;
  (global as any).requests[ip] = bucket;

  next();
};
