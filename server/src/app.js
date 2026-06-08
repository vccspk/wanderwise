import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import config from './config.js';
import db from './db.js';
import { apiLimiter, authLimiter, writeLimiter } from './middleware/rateLimit.js';

import publicRoutes from './routes/public.js';
import signupRoutes from './routes/signup.js';
import trackRoutes from './routes/track.js';
import liveRoutes from './routes/live.js';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';

export function createApp() {
  const app = express();

  // Don't advertise the framework.
  app.disable('x-powered-by');
  // Correct client IPs (rate limiting, IP hashing) when behind proxies.
  app.set('trust proxy', config.trustProxy);

  // Security headers. This process serves BOTH the API and the static site,
  // which pulls in third-party resources (Google Fonts, Unsplash imagery, the
  // Travelpayouts flight widget). Helmet's default Content-Security-Policy and
  // Cross-Origin-Embedder-Policy would block those, so we turn them off here.
  // Everything else helmet sets (HSTS, nosniff, frameguard, etc.) stays on.
  // TODO: replace `contentSecurityPolicy: false` with a tailored allowlist.
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    })
  );

  // Request logging (quiet during tests).
  if (config.env !== 'test') {
    app.use(morgan(config.isProd ? 'combined' : 'dev'));
  }

  app.use(express.json({ limit: '100kb' }));

  const origins = config.corsOrigins;
  app.use(cors({ origin: origins.includes('*') ? true : origins }));

  // Liveness + DB readiness check.
  app.get('/api/health', (_req, res) => {
    let dbOk = true;
    try {
      db.prepare('SELECT 1').get();
    } catch {
      dbOk = false;
    }
    res.status(dbOk ? 200 : 503).json({ ok: dbOk, db: dbOk, ts: Date.now() });
  });

  // Broad rate limit across the whole API, with tighter limits on sensitive paths.
  app.use('/api', apiLimiter);
  app.use('/api/auth', authLimiter);
  app.use(['/api/waitlist', '/api/newsletter', '/api/track'], writeLimiter);

  // Auth
  app.use('/api/auth', authRoutes);

  // Public API
  app.use('/api', publicRoutes);
  app.use('/api', signupRoutes);
  app.use('/api', trackRoutes);
  app.use('/api', liveRoutes);

  // Protected admin API
  app.use('/api/admin', adminRoutes);

  // 404 for unknown API routes (must come before the static/HTML fallback so
  // a bad /api/* path returns JSON, not the HTML 404 page).
  app.use('/api', (_req, res) => res.status(404).json({ error: 'not found' }));

  // ── Static frontend ───────────────────────────────────────────────
  // Serve the built site from public/. One process, one origin: the frontend
  // calls /api on the same host, so there's no CORS in production. PUBLIC_DIR
  // overrides the location (handy in containers); default is the repo's public/.
  const __dirname = dirname(fileURLToPath(import.meta.url));
  const publicDir = process.env.PUBLIC_DIR || join(__dirname, '..', '..', 'public');

  app.use(
    express.static(publicDir, {
      extensions: ['html'], // /about → about.html
      setHeaders(res, filePath) {
        // HTML should always be revalidated; fingerprinted-ish assets can cache.
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=3600');
        }
      },
    })
  );

  // Anything else that isn't an asset: serve the 404 page (GET) or 404 JSON.
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    res.status(404).sendFile(join(publicDir, '404.html'), (err) => {
      if (err) res.status(404).type('txt').send('Not found');
    });
  });

  // Central error handler
  app.use((err, _req, res, _next) => {
    // Malformed JSON bodies surface as a SyntaxError from express.json().
    if (err?.type === 'entity.parse.failed' || err instanceof SyntaxError) {
      return res.status(400).json({ error: 'invalid JSON body' });
    }
    if (err?.type === 'entity.too.large') {
      return res.status(413).json({ error: 'request body too large' });
    }
    console.error(err);
    const body = { error: 'internal server error' };
    if (!config.isProd && err?.message) body.detail = err.message;
    res.status(500).json(body);
  });

  return app;
}
