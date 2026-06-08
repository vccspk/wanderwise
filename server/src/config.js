// Centralized, validated configuration. Import this instead of reading
// process.env directly so every module sees the same parsed/validated values
// and startup fails fast (or warns loudly) on misconfiguration.
import 'dotenv/config';
import { randomBytes } from 'node:crypto';

const isProd = process.env.NODE_ENV === 'production';

// Values that must never be left at their placeholder in production.
const INSECURE_ADMIN_KEYS = new Set([
  '',
  'change-me-to-a-long-random-secret',
]);

function required(name) {
  const v = process.env[name];
  if (!v) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return v;
}

// JWT secret: required in production; in dev we generate an ephemeral one so the
// server still boots (tokens just won't survive a restart, which is fine locally).
function resolveJwtSecret() {
  const fromEnv = process.env.JWT_SECRET;
  if (fromEnv && fromEnv.length >= 16) return fromEnv;

  if (isProd) {
    throw new Error(
      'JWT_SECRET must be set to a strong (>=16 char) value in production'
    );
  }
  const ephemeral = randomBytes(32).toString('hex');
  console.warn(
    '[config] JWT_SECRET not set — using an ephemeral dev secret. ' +
      'Sessions will be invalidated on restart. Set JWT_SECRET in .env to persist them.'
  );
  return ephemeral;
}

const adminKey = process.env.ADMIN_KEY || '';
const adminEnabled = !INSECURE_ADMIN_KEYS.has(adminKey);

if (isProd && !adminEnabled) {
  throw new Error('ADMIN_KEY must be set to a real secret in production');
}
if (!adminEnabled) {
  console.warn(
    '[config] ADMIN_KEY is unset or a placeholder — /api/admin/* routes are disabled.'
  );
}

const config = {
  env: process.env.NODE_ENV || 'development',
  isProd,
  port: Number(process.env.PORT) || 4000,
  databasePath: process.env.DATABASE_PATH || './data/wanderwise.db',

  // CORS: comma-separated allowlist, or '*' for any origin.
  corsOrigins: (process.env.CORS_ORIGIN || '*').split(',').map((s) => s.trim()),

  // express `trust proxy` value. Set to the number of proxy hops in front of
  // the app (e.g. 1 behind a single load balancer) so client IPs are correct.
  trustProxy: parseTrustProxy(process.env.TRUST_PROXY),

  adminKey,
  adminEnabled,

  jwtSecret: resolveJwtSecret(),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '30d',
  bcryptRounds: Math.min(Math.max(Number(process.env.BCRYPT_ROUNDS) || 12, 10), 15),

  travelpayoutsToken: process.env.TRAVELPAYOUTS_TOKEN || '',
  travelpayoutsMarker: process.env.TRAVELPAYOUTS_MARKER || '',
};

function parseTrustProxy(raw) {
  if (raw == null || raw === '') return false;
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  const n = Number(raw);
  return Number.isFinite(n) ? n : raw; // allow subnet strings too
}

export default config;
