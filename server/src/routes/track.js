import { Router } from 'express';
import { createHash } from 'node:crypto';
import db from '../db.js';
import config from '../config.js';
import { buildHotelAffiliateLink } from '../travelpayouts.js';
import { DATE_RE } from '../lib/validate.js';

const router = Router();

const VALID_TYPES = ['page_view', 'search', 'affiliate_click'];

// Coarse, non-reversible visitor fingerprint — never store raw IPs.
// req.ip honours `trust proxy`, so it's the real client when configured.
function hashIp(req) {
  const ip = req.ip || req.socket?.remoteAddress || '';
  if (!ip) return null;
  return createHash('sha256').update(ip + config.adminKey).digest('hex').slice(0, 16);
}

const insertEvent = db.prepare(`
  INSERT INTO events (type, hotel_id, destination_slug, path, referrer, meta, user_agent, ip_hash)
  VALUES (@type, @hotel_id, @destination_slug, @path, @referrer, @meta, @user_agent, @ip_hash)
`);

// POST /api/track
// { type, hotelId?, destination?, path?, referrer?, meta? }
router.post('/track', (req, res) => {
  const b = req.body || {};
  const type = b.type;

  if (!VALID_TYPES.includes(type)) {
    return res.status(400).json({ error: `type must be one of ${VALID_TYPES.join(', ')}` });
  }

  insertEvent.run({
    type,
    hotel_id: Number.isInteger(b.hotelId) ? b.hotelId : null,
    destination_slug: b.destination ? String(b.destination).slice(0, 64) : null,
    path: b.path ? String(b.path).slice(0, 512) : null,
    referrer: b.referrer ? String(b.referrer).slice(0, 512) : null,
    meta: b.meta ? JSON.stringify(b.meta).slice(0, 2000) : null,
    user_agent: (req.headers['user-agent'] || '').slice(0, 512) || null,
    ip_hash: hashIp(req),
  });

  // Beacon-friendly: tiny body, always 204 on success.
  res.status(204).end();
});

// Convenience redirect+track for affiliate links:
// GET /api/go/:hotelId?checkIn=&checkOut=&adults=
//   → logs an affiliate_click, then 302s to a Travelpayouts-marked deep link
//     (falls back to the stored booking_url if no marker is configured).
router.get('/go/:hotelId', (req, res) => {
  const id = Number(req.params.hotelId);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'invalid hotel id' });

  const hotel = db
    .prepare('SELECT id, destination_id, name, booking_url FROM hotels WHERE id = ?')
    .get(id);
  if (!hotel) return res.status(404).json({ error: 'hotel not found' });

  const dest = db.prepare('SELECT slug, name FROM destinations WHERE id = ?').get(hotel.destination_id);

  const checkIn = DATE_RE.test(req.query.checkIn) ? req.query.checkIn : undefined;
  const checkOut = DATE_RE.test(req.query.checkOut) ? req.query.checkOut : undefined;
  const adults = Math.min(Math.max(parseInt(req.query.adults) || 2, 1), 6);

  const affiliate = buildHotelAffiliateLink({
    name: hotel.name,
    city: dest?.name,
    checkIn,
    checkOut,
    adults,
  });
  const target = affiliate || hotel.booking_url;
  if (!target) return res.status(404).json({ error: 'no booking link available' });

  insertEvent.run({
    type: 'affiliate_click',
    hotel_id: hotel.id,
    destination_slug: dest?.slug || null,
    path: req.originalUrl.slice(0, 512),
    referrer: (req.headers['referer'] || '').slice(0, 512) || null,
    meta: JSON.stringify({ marked: !!affiliate, checkIn, checkOut, adults }).slice(0, 2000),
    user_agent: (req.headers['user-agent'] || '').slice(0, 512) || null,
    ip_hash: hashIp(req),
  });

  res.redirect(302, target);
});

export default router;
