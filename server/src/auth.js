// User authentication core: password hashing, token signing/verification, and
// the small user data-access layer. Routes stay thin by calling into here.
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from './db.js';
import config from './config.js';

// ── Password hashing ──────────────────────────────────────────────
export function hashPassword(plain) {
  return bcrypt.hash(plain, config.bcryptRounds);
}

export function verifyPassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

// A valid throwaway hash to compare against when an email isn't found, so login
// timing doesn't leak which emails are registered. Computed once at load.
export const DUMMY_HASH = bcrypt.hashSync('unused-placeholder-password', config.bcryptRounds);

// ── Tokens (stateless JWT) ────────────────────────────────────────
export function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, name: user.name },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch {
    return null;
  }
}

// ── User repository ───────────────────────────────────────────────
const _insertUser = db.prepare(
  `INSERT INTO users (email, name, password_hash) VALUES (@email, @name, @password_hash)`
);
const _byEmail = db.prepare('SELECT * FROM users WHERE email = ?');
const _byId = db.prepare('SELECT * FROM users WHERE id = ?');
const _touchLogin = db.prepare(`UPDATE users SET last_login_at = datetime('now') WHERE id = ?`);

export function findUserByEmail(email) {
  return _byEmail.get(email);
}

export function findUserById(id) {
  return _byId.get(id);
}

export async function createUser({ email, name, password }) {
  const password_hash = await hashPassword(password);
  const info = _insertUser.run({ email, name, password_hash });
  return _byId.get(info.lastInsertRowid);
}

export function markLogin(id) {
  _touchLogin.run(id);
}

// Strip secrets before sending a user to the client.
export function publicUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    createdAt: row.created_at,
  };
}
