// src/main.ts — Visions of the Night Dream Engine (Production Elite v1.0.0)
import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import multer from 'multer';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import slowDown from 'express-slow-down';
import { prisma } from './prisma';
import dreamRoutes from './dream.routes';
import authRoutes from './auth.routes';
import interpretationRoutes from './interpretation.routes';
import symbolRoutes from './symbol.routes';
import bibleRoutes from './bible.routes';
import historyRoutes from './history.routes';
import exportRoutes from './export.routes';
import { errorHandler } from './error.middleware';
import { authMiddleware } from './middleware/auth';

const app = express();

// ======================= CONFIGURATION =======================
const PORT = Number(process.env.PORT) || 4002;
const HOST = process.env.HOST || '0.0.0.0';
const isDev = process.env.NODE_ENV !== 'production';

// ======================= FILE UPLOADS =======================
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (_req, file, cb) => {
    const allowed = ['audio/', 'image/', 'video/'];
    const valid = allowed.some(type => file.mimetype.startsWith(type));
    cb(null, valid);
  },
});

// ======================= SECURITY & PERFORMANCE =======================
app.set('trust proxy', 1);
app.use(compression());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 500,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many requests — the night asks you to rest.' },
  skip: (req) => req.ip === '127.0.0.1' && isDev,
});

const speedLimiter = slowDown({
  windowMs: 15 * 60 * 1000,
  delayAfter: 100,
  delayMs: () => 500,
});

app.use('/api', limiter, speedLimiter);

app.use(
  helmet({
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        baseUri: ["'self'"],
        fontSrc: ["'self'", 'https:', 'data:'],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        mediaSrc: ["'self'", 'https:'],
        objectSrc: ["'none'"],
        scriptSrc: ["'self'", isDev ? "'unsafe-inline'" : "'self'"],
        scriptSrcAttr: ["'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https:'],
        upgradeInsecureRequests: [],
      },
    },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
  })
);

const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:3000',
  'https://visionsofthenight.app',
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.some(o => origin.startsWith(o))) {
        callback(null, true);
      } else {
        callback(new Error('CORS denied'));
      }
    },
    credentials: true,
  })
);

app.use(morgan(isDev ? 'dev' : 'combined'));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// ======================= HEALTH & METRICS =======================
app.get('/health', async (_req: Request, res: Response) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      status: 'ALIVE',
      service: 'Visions of the Night — Dream Engine',
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
      uptime: `${Math.floor(process.uptime())}s`,
      message: 'The night is listening.',
    });
  } catch (error: any) {
    console.error('Health check failed:', error);
    res.status(503).json({
      status: 'DEGRADED',
      error: 'Database unreachable',
      details: error.message,
    });
  }
});

app.get('/metrics', (_req: Request, res: Response) => {
  res.set('Content-Type', 'text/plain');
  res.send(`
# Visions of the Night Metrics
uptime_seconds ${process.uptime()}
memory_usage_bytes ${JSON.stringify(process.memoryUsage())}
  `);
});

// ======================= ROUTES =======================
app.use('/api/auth', authRoutes);
app.use('/api/bible', bibleRoutes);
app.use('/api/symbols', symbolRoutes);

app.use('/api/dreams', authMiddleware, dreamRoutes);
app.use('/api/interpretations', authMiddleware, interpretationRoutes);
app.use('/api/history', authMiddleware, historyRoutes);
app.use('/api/export', authMiddleware, exportRoutes);

// ======================= FILE ENDPOINTS =======================
app.post(
  '/api/dreams/:id/voice',
  authMiddleware,
  upload.single('audio'),
  async (req: Request, res: Response) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file uploaded' });
    }

    // TODO: Send to transcription service (Whisper, Deepgram, etc.)
    console.log(`Voice received: ${req.file.originalname} (${req.file.size} bytes)`);

    res.json({
      message: 'Voice received — the night is transcribing your dream...',
      filename: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
    });
  }
);

// ======================= 404 & ERROR HANDLING =======================
app.use('*', (_req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not found',
    message: 'The path you seek is hidden in the night.',
  });
});

app.use(errorHandler);

// ======================= SERVER START =======================
const server = app.listen(PORT, HOST, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║               VISIONS OF THE NIGHT                        ║
║               Dream Engine — Elite v1.0.0                 ║
╚═══════════════════════════════════════════════════════════╝
Server running → http://localhost:${PORT}
Health Check   → http://localhost:${PORT}/health
Environment    → ${process.env.NODE_ENV || 'development'}
Ready for dreams. The night remembers everything.
  `);
});

// ======================= GRACEFUL SHUTDOWN =======================
const gracefulShutdown = async (signal: string) => {
  console.log(`\n${signal} received — the night is closing its eyes...`);
  server.close(async () => {
    console.log('HTTP server closed.');
    await prisma.$disconnect();
    console.log('Prisma disconnected. Good night.');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('Force shutdown — the night resists no more.');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION:', err);
});
process.on('unhandledRejection', (reason) => {
  console.error('UNHANDLED REJECTION:', reason);
});

export default app;