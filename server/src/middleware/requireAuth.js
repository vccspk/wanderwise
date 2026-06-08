import { verifyToken, findUserById, publicUser } from '../auth.js';

// Pull a bearer token off the Authorization header.
function bearer(req) {
  const h = req.get('authorization') || '';
  const m = /^Bearer\s+(.+)$/i.exec(h.trim());
  return m ? m[1] : null;
}

// Verify the token and load the user. On success sets req.user (public shape)
// and req.userId. Use `requireAuth` to gate a route; `attachUser` to make auth
// optional (req.user is null when absent/invalid).
function authenticate(req) {
  const token = bearer(req);
  if (!token) return null;
  const claims = verifyToken(token);
  if (!claims?.sub) return null;
  const row = findUserById(claims.sub);
  return row || null;
}

export function requireAuth(req, res, next) {
  const row = authenticate(req);
  if (!row) return res.status(401).json({ error: 'authentication required' });
  req.userRow = row;
  req.userId = row.id;
  req.user = publicUser(row);
  next();
}

export function attachUser(req, _res, next) {
  const row = authenticate(req);
  if (row) {
    req.userRow = row;
    req.userId = row.id;
    req.user = publicUser(row);
  }
  next();
}
