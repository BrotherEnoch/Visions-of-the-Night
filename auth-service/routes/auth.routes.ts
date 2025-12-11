// src/routes/auth.routes.ts
import { Router } from 'express';
import {
  register,
  login,
  logout,
  refresh,
} from '../controllers/auth.controller';
import {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
} from '../controllers/user.controller';
import {
  forgotPassword,
  resetPassword,
} from '../controllers/password.controller';
import { protect, restrictTo } from '../middleware/auth.middleware';
import { loginLimiter } from '../middleware/rate-limit.middleware';
import passport from 'passport';
import '../services/oauth.service'; // triggers setup

const router = Router();

// Public routes
router.post('/register', register);
router.post('/login', loginLimiter, login);
router.post('/logout', logout);
router.post('/refresh', refresh);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

// OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false }), (req: any, res) => {
  const { tokens } = req.user;
  // Redirect to frontend with tokens
  res.redirect(`${process.env.FRONTEND_URL}/auth/success?access=${tokens.accessToken}&refresh=${tokens.refreshToken}`);
});

// Protected routes
router.use(protect);
router.get('/me', getProfile);
router.patch('/profile', updateProfile);
router.patch('/change-password', changePassword);
router.delete('/account', deleteAccount);

// Admin only
router.get('/admin/users', restrictTo('ADMIN'), async (req, res) => {
  const users = await require('@prisma/client').PrismaClient().user.findMany({
    select: { id: true, email: true, name: true, role: true, createdAt: true },
  });
  res.json(users);
});

export default router;