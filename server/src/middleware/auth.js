import { timingSafeEqual } from 'node:crypto';
import config from '../config.js';

// Guards /api/admin/*. Requires header "x-admin-key" to match ADMIN_KEY.
export function requireAdmin(req, res, next) {
  if (!config.adminEnabled) {
    return res.status(503).json({
      error: 'admin disabled: set a real ADMIN_KEY in the server environment',
    });
  }

  const provided = req.get('x-admin-key') || '';

  // Constant-time compare to avoid leaking key length/content via timing.
  const a = Buffer.from(provided);
  const b = Buffer.from(config.adminKey);
  const ok = a.length === b.length && timingSafeEqual(a, b);

  if (!ok) return res.status(401).json({ error: 'unauthorized' });
  next();
}
