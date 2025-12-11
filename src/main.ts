// main.ts — root of project (exactly where it belongs)
import 'dotenv/config';
import express from 'express';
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

// ======================= FILE UPLOADS (VOICE + IMAGES) =======================
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB max
  fileFilter: (_req, file, cb) => {
    const allowed = ['audio/', 'image/', 'video/'];
    const isAllowed = allowed.some(type => file.mimetype.startsWith(type));
    if (!isAllowed) {
      return cb(new Error('Invalid file type — only audio, image, and video allowed'));
    }
    cb(null, true);
  },
});

// ======================= PERFORMANCE & SECURITY =======================
// Compression
app.use(compression());

// Advanced rate limiting (per IP)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // Limit each IP to 500 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests — the night asks you to wait." },
});

const speedLimiter = slowDown({
  windowMs: 15 * 60 * 1000,
  delayAfter: 100,
  delayMs: () => 500,
});

app.use('/api', limiter, speedLimiter);

// Helmet with stronger CSP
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
        scriptSrc: ["'self'", "'unsafe-inline'"], // Next.js needs inline for hydration
        scriptSrcAttr: ["'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https:'],
        upgradeInsecureRequests: [],
      },
    },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
  })
);

// CORS with explicit origin
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:3000",
  "https://visionsofthenight.app",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.some(o => origin.startsWith(o))) {
        callback(null, true);
      } else {
        callback(new Error("CORS not allowed"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Logging
app.use(
  morgan('combined', {
    stream: { write: (message) => console.log(message.trim()) },
  })
);

// Body parsing
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// ======================= HEALTH CHECK =======================
app.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      status: 'ALIVE',
      service: 'Visions of the Night — Dream Engine',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      message: 'The night is listening.',
    });
  } catch (error: any) {
    console.error('Health check failed:', error);
    res.status(503).json({
      status: 'DOWN',
      error: 'Database unreachable',
      details: error.message,
    });
  }
});

// ======================= API ROUTES =======================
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
  async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file uploaded' });
    }
    // TODO: Send to transcription service
    res.json({
      message: 'Voice recording received — transcription started',
      size: req.file.size,
      mimetype: req.file.mimetype,
    });
  }
);

// ======================= 404 & ERROR HANDLING =======================
app.use('*', (_req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: 'The path you seek is hidden in the night.',
  });
});

app.use(errorHandler);

// ======================= SERVER START =======================
const PORT = Number(process.env.PORT) || 4002;
const HOST = '0.0.0.0';

const server = app.listen(PORT, HOST, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║               VISIONS OF THE NIGHT                        ║
║               Dream Engine — Elite v1.0.0                 ║
╚═══════════════════════════════════════════════════════════╝
Server running on http://localhost:${PORT}
Health: http://localhost:${PORT}/health
Environment: ${process.env.NODE_ENV || 'development'}
Ready for dreams. The night remembers everything.
  `);
});

// ======================= GRACEFUL SHUTDOWN =======================
const gracefulShutdown = async (signal: string) => {
  console.log(`\n${signal} received — closing gracefully...`);
  server.close(async () => {
    console.log("HTTP server closed.");
    await prisma.$disconnect();
    console.log("Database disconnected. Good night.");
    process.exit(0);
  });

  // Force close after 10s
  setTimeout(() => {
    console.error("Forcing shutdown...");
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Enhanced error handling
process.on('uncaughtException', (error) => {
  console.error('UNCAUGHT EXCEPTION:', error);
  // Don't crash — dreams are sacred
});

process.on('unhandledRejection', (reason) => {
  console.error('UNHANDLED REJECTION:', reason);
});