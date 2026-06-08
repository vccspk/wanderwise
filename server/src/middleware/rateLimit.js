import rateLimit from 'express-rate-limit';

const json = (_req, res) =>
  res.status(429).json({ error: 'too many requests, please slow down' });

// Generous catch-all for the whole API surface.
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 600,
  standardHeaders: true,
  legacyHeaders: false,
  handler: json,
});

// Tight limit on credential endpoints to blunt brute-force / credential stuffing.
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler: json,
  // Count failed attempts harder by not skipping successful ones.
});

// Moderate limit on unauthenticated writes (signups, analytics beacons).
export const writeLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  handler: json,
});
