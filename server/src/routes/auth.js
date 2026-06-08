import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { isValidEmail, normalizeEmail } from '../lib/validate.js';
import {
  createUser,
  findUserByEmail,
  verifyPassword,
  signToken,
  markLogin,
  publicUser,
  DUMMY_HASH,
} from '../auth.js';

const router = Router();

const MIN_PASSWORD = 8;
const MAX_PASSWORD_BYTES = 72; // bcrypt only hashes the first 72 bytes.

function validatePassword(raw) {
  if (typeof raw !== 'string' || raw.length < MIN_PASSWORD) {
    return `password must be at least ${MIN_PASSWORD} characters`;
  }
  if (Buffer.byteLength(raw, 'utf8') > MAX_PASSWORD_BYTES) {
    return `password must be at most ${MAX_PASSWORD_BYTES} bytes`;
  }
  return null;
}

function cleanName(raw, fallbackEmail) {
  const n = typeof raw === 'string' ? raw.trim().slice(0, 80) : '';
  return n || fallbackEmail.split('@')[0];
}

// POST /api/auth/register  { name, email, password } → { token, user }
router.post(
  '/register',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    const email = normalizeEmail(b.email);

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'a valid email is required' });
    }
    const pwErr = validatePassword(b.password);
    if (pwErr) return res.status(400).json({ error: pwErr });

    if (findUserByEmail(email)) {
      return res.status(409).json({ error: 'an account with that email already exists' });
    }

    const user = await createUser({
      email,
      name: cleanName(b.name, email),
      password: b.password,
    });
    markLogin(user.id);

    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  })
);

// POST /api/auth/login  { email, password } → { token, user }
router.post(
  '/login',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    const email = normalizeEmail(b.email);
    const password = typeof b.password === 'string' ? b.password : '';

    // Generic error for both "no such user" and "wrong password" so we don't
    // reveal which emails are registered.
    const fail = () => res.status(401).json({ error: 'invalid email or password' });

    if (!isValidEmail(email) || !password) return fail();

    const user = findUserByEmail(email);
    if (!user) {
      // Spend a little time anyway to keep timing roughly uniform.
      await verifyPassword(password, DUMMY_HASH);
      return fail();
    }

    const ok = await verifyPassword(password, user.password_hash);
    if (!ok) return fail();

    markLogin(user.id);
    res.json({ token: signToken(user), user: publicUser(user) });
  })
);

// GET /api/auth/me → { user }  (requires a valid token)
router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

// POST /api/auth/logout
// Tokens are stateless JWTs, so logout is enforced client-side by dropping the
// token. This endpoint exists for symmetry / future server-side revocation.
router.post('/logout', (_req, res) => {
  res.json({ ok: true });
});

export default router;
