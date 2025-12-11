import { Request, Response, NextFunction } from "express";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Fake auth — just lets everything through for now
  // Real JWT will come later
  (req as any).user = { id: "test-user-123", email: "you@visionsofthenight.app" };
  next();
};
