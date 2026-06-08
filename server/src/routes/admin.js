import { Router } from 'express';
import db from '../db.js';
import { requireAdmin } from '../middleware/auth.js';
import { getHotelById, listHotels } from '../repo.js';

const router = Router();
router.use(requireAdmin); // every route below is protected

const BUDGET_TIERS = ['budget', 'mid', 'upper', 'luxury'];
const budgetTier = (p) =>
  p < 200 ? 'budget' : p < 500 ? 'mid' : p < 900 ? 'upper' : 'luxury';

function replaceTags(hotelId, vibes, types) {
  db.prepare('DELETE FROM hotel_tags WHERE hotel_id = ?').run(hotelId);
  const ins = db.prepare(
    'INSERT OR IGNORE INTO hotel_tags (hotel_id, kind, value) VALUES (?, ?, ?)'
  );
  for (const v of vibes || []) ins.run(hotelId, 'vibe', String(v));
  for (const t of types || []) ins.run(hotelId, 'type', String(t));
}

// ── Hotels CRUD ───────────────────────────────────────────────────

// GET /api/admin/hotels — all hotels (incl. coming-soon destinations)
router.get('/hotels', (_req, res) => {
  res.json({ hotels: listHotels() });
});

// POST /api/admin/hotels
router.post('/hotels', (req, res) => {
  const b = req.body || {};
  const dest = b.destination_slug
    ? db.prepare('SELECT id FROM destinations WHERE slug = ?').get(b.destination_slug)
    : db.prepare('SELECT id FROM destinations WHERE id = ?').get(b.destination_id);

  if (!dest) return res.status(400).json({ error: 'destination_slug or destination_id is required and must exist' });
  if (!b.name || !Number.isFinite(b.price)) {
    return res.status(400).json({ error: 'name and numeric price are required' });
  }

  const tier = BUDGET_TIERS.includes(b.budget_tier) ? b.budget_tier : budgetTier(b.price);
  const maxOrder =
    db.prepare('SELECT COALESCE(MAX(sort_order), -1) m FROM hotels WHERE destination_id = ?').get(dest.id).m;

  const info = db.prepare(`
    INSERT INTO hotels (destination_id, name, price, currency, stars, budget_tier, why, image, booking_url, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    dest.id, b.name, b.price, b.currency || 'USD', b.stars ?? 5, tier,
    b.why || '', b.image || null, b.booking_url || null, maxOrder + 1
  );

  replaceTags(info.lastInsertRowid, b.vibes, b.types);
  res.status(201).json(getHotelById(info.lastInsertRowid));
});

// PATCH /api/admin/hotels/:id — partial update
router.patch('/hotels/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM hotels WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'hotel not found' });

  const b = req.body || {};
  const fields = {
    name: b.name ?? existing.name,
    price: Number.isFinite(b.price) ? b.price : existing.price,
    currency: b.currency ?? existing.currency,
    stars: b.stars ?? existing.stars,
    why: b.why ?? existing.why,
    image: b.image ?? existing.image,
    booking_url: b.booking_url ?? existing.booking_url,
    sort_order: b.sort_order ?? existing.sort_order,
  };
  fields.budget_tier = BUDGET_TIERS.includes(b.budget_tier)
    ? b.budget_tier
    : budgetTier(fields.price);

  db.prepare(`
    UPDATE hotels SET
      name=@name, price=@price, currency=@currency, stars=@stars,
      budget_tier=@budget_tier, why=@why, image=@image, booking_url=@booking_url,
      sort_order=@sort_order, updated_at=datetime('now')
    WHERE id=@id
  `).run({ ...fields, id });

  if (b.vibes || b.types) {
    replaceTags(
      id,
      b.vibes ?? getHotelById(id).vibes,
      b.types ?? getHotelById(id).types
    );
  }

  res.json(getHotelById(id));
});

// DELETE /api/admin/hotels/:id
router.delete('/hotels/:id', (req, res) => {
  const info = db.prepare('DELETE FROM hotels WHERE id = ?').run(Number(req.params.id));
  if (info.changes === 0) return res.status(404).json({ error: 'hotel not found' });
  res.json({ ok: true, deleted: info.changes });
});

// ── Destinations CRUD ─────────────────────────────────────────────

router.post('/destinations', (req, res) => {
  const b = req.body || {};
  if (!b.slug || !b.name || !b.country || !b.region) {
    return res.status(400).json({ error: 'slug, name, country, region are required' });
  }
  const status = b.status === 'live' ? 'live' : 'coming_soon';
  try {
    const info = db.prepare(`
      INSERT INTO destinations (slug, name, country, region, status, headline, blurb, hero_image, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      b.slug, b.name, b.country, b.region, status,
      b.headline || null, b.blurb || null, b.hero_image || null, b.sort_order ?? 999
    );
    res.status(201).json(db.prepare('SELECT * FROM destinations WHERE id = ?').get(info.lastInsertRowid));
  } catch (err) {
    if (String(err.message).includes('UNIQUE')) {
      return res.status(409).json({ error: 'a destination with that slug already exists' });
    }
    throw err;
  }
});

router.patch('/destinations/:slug', (req, res) => {
  const existing = db.prepare('SELECT * FROM destinations WHERE slug = ?').get(req.params.slug);
  if (!existing) return res.status(404).json({ error: 'destination not found' });

  const b = req.body || {};
  const status = b.status && ['live', 'coming_soon'].includes(b.status) ? b.status : existing.status;

  db.prepare(`
    UPDATE destinations SET
      name=@name, country=@country, region=@region, status=@status,
      headline=@headline, blurb=@blurb, hero_image=@hero_image, sort_order=@sort_order,
      updated_at=datetime('now')
    WHERE slug=@slug
  `).run({
    name: b.name ?? existing.name,
    country: b.country ?? existing.country,
    region: b.region ?? existing.region,
    status,
    headline: b.headline ?? existing.headline,
    blurb: b.blurb ?? existing.blurb,
    hero_image: b.hero_image ?? existing.hero_image,
    sort_order: b.sort_order ?? existing.sort_order,
    slug: req.params.slug,
  });

  res.json(db.prepare('SELECT * FROM destinations WHERE slug = ?').get(req.params.slug));
});

router.delete('/destinations/:slug', (req, res) => {
  const info = db.prepare('DELETE FROM destinations WHERE slug = ?').run(req.params.slug);
  if (info.changes === 0) return res.status(404).json({ error: 'destination not found' });
  res.json({ ok: true });
});

// ── Signups (read, paginated) ─────────────────────────────────────

// Clamp ?limit (1–500, default 100) and ?offset (>=0).
function page(req) {
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 100, 1), 500);
  const offset = Math.max(parseInt(req.query.offset) || 0, 0);
  return { limit, offset };
}

router.get('/waitlist', (req, res) => {
  const { limit, offset } = page(req);
  const total = db.prepare('SELECT COUNT(*) n FROM waitlist').get().n;
  const waitlist = db
    .prepare('SELECT * FROM waitlist ORDER BY created_at DESC LIMIT ? OFFSET ?')
    .all(limit, offset);
  res.json({ total, limit, offset, waitlist });
});

router.get('/newsletter', (req, res) => {
  const { limit, offset } = page(req);
  const total = db.prepare('SELECT COUNT(*) n FROM newsletter').get().n;
  const subscribers = db
    .prepare('SELECT * FROM newsletter ORDER BY created_at DESC LIMIT ? OFFSET ?')
    .all(limit, offset);
  res.json({ total, limit, offset, subscribers });
});

// ── Users (read, paginated) ───────────────────────────────────────
router.get('/users', (req, res) => {
  const { limit, offset } = page(req);
  const total = db.prepare('SELECT COUNT(*) n FROM users').get().n;
  const users = db
    .prepare('SELECT id, email, name, created_at, last_login_at FROM users ORDER BY created_at DESC LIMIT ? OFFSET ?')
    .all(limit, offset);
  res.json({ total, limit, offset, users });
});

// ── Analytics summary ─────────────────────────────────────────────

// GET /api/admin/analytics?days=30
router.get('/analytics', (req, res) => {
  const days = Math.min(Math.max(Number(req.query.days) || 30, 1), 365);
  const since = `-${days} days`;

  const totals = db.prepare(`
    SELECT type, COUNT(*) n FROM events
    WHERE created_at >= datetime('now', ?) GROUP BY type
  `).all(since);

  const topHotels = db.prepare(`
    SELECT h.id, h.name, COUNT(*) clicks
    FROM events e JOIN hotels h ON h.id = e.hotel_id
    WHERE e.type = 'affiliate_click' AND e.created_at >= datetime('now', ?)
    GROUP BY h.id ORDER BY clicks DESC LIMIT 10
  `).all(since);

  const topDestinations = db.prepare(`
    SELECT destination_slug, COUNT(*) views
    FROM events
    WHERE type = 'page_view' AND destination_slug IS NOT NULL
      AND created_at >= datetime('now', ?)
    GROUP BY destination_slug ORDER BY views DESC LIMIT 10
  `).all(since);

  const daily = db.prepare(`
    SELECT date(created_at) day, type, COUNT(*) n
    FROM events WHERE created_at >= datetime('now', ?)
    GROUP BY day, type ORDER BY day DESC
  `).all(since);

  res.json({
    window_days: days,
    totals: Object.fromEntries(totals.map((t) => [t.type, t.n])),
    top_hotels_by_clicks: topHotels,
    top_destinations_by_views: topDestinations,
    daily,
    waitlist_total: db.prepare('SELECT COUNT(*) n FROM waitlist').get().n,
    newsletter_total: db.prepare('SELECT COUNT(*) n FROM newsletter').get().n,
  });
});

export default router;
