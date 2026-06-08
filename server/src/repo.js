// Shared data-access helpers used by both public and admin routes.
import db from './db.js';

// Attach vibe/type tag arrays to a set of hotel rows in one query.
function attachTags(hotels) {
  if (hotels.length === 0) return hotels;
  const ids = hotels.map((h) => h.id);
  const placeholders = ids.map(() => '?').join(',');
  const tags = db
    .prepare(`SELECT hotel_id, kind, value FROM hotel_tags WHERE hotel_id IN (${placeholders})`)
    .all(...ids);

  const byHotel = new Map();
  for (const h of hotels) byHotel.set(h.id, { ...h, vibes: [], types: [] });
  for (const t of tags) {
    const h = byHotel.get(t.hotel_id);
    if (!h) continue;
    (t.kind === 'vibe' ? h.vibes : h.types).push(t.value);
  }
  return hotels.map((h) => byHotel.get(h.id));
}

export function listDestinations({ status } = {}) {
  const rows = status
    ? db.prepare('SELECT * FROM destinations WHERE status = ? ORDER BY sort_order, name').all(status)
    : db.prepare('SELECT * FROM destinations ORDER BY sort_order, name').all();

  // Annotate with live hotel counts.
  const counts = db
    .prepare('SELECT destination_id, COUNT(*) n FROM hotels GROUP BY destination_id')
    .all();
  const countMap = new Map(counts.map((c) => [c.destination_id, c.n]));
  return rows.map((d) => ({ ...d, hotel_count: countMap.get(d.id) || 0 }));
}

export function getDestination(slug) {
  return db.prepare('SELECT * FROM destinations WHERE slug = ?').get(slug);
}

export function getHotelById(id) {
  const row = db.prepare('SELECT * FROM hotels WHERE id = ?').get(id);
  if (!row) return null;
  return attachTags([row])[0];
}

export function listHotels({ destinationSlug } = {}) {
  let rows;
  if (destinationSlug) {
    rows = db
      .prepare(
        `SELECT h.* FROM hotels h
         JOIN destinations d ON d.id = h.destination_id
         WHERE d.slug = ? ORDER BY h.sort_order, h.price`
      )
      .all(destinationSlug);
  } else {
    rows = db.prepare('SELECT * FROM hotels ORDER BY destination_id, sort_order').all();
  }
  return attachTags(rows);
}

// Filtered search. All filters optional; tags match ANY of the requested values.
export function searchHotels({ destination, budget, vibes = [], types = [], maxPrice } = {}) {
  const where = [];
  const params = [];

  let sql = `SELECT DISTINCT h.* FROM hotels h
             JOIN destinations d ON d.id = h.destination_id`;

  if (vibes.length || types.length) {
    sql += ` JOIN hotel_tags t ON t.hotel_id = h.id`;
  }

  where.push("d.status = 'live'");

  if (destination) { where.push('d.slug = ?'); params.push(destination); }
  if (budget)      { where.push('h.budget_tier = ?'); params.push(budget); }
  if (maxPrice)    { where.push('h.price <= ?'); params.push(maxPrice); }

  if (vibes.length || types.length) {
    const tagClauses = [];
    if (vibes.length) {
      tagClauses.push(`(t.kind = 'vibe' AND t.value IN (${vibes.map(() => '?').join(',')}))`);
      params.push(...vibes);
    }
    if (types.length) {
      tagClauses.push(`(t.kind = 'type' AND t.value IN (${types.map(() => '?').join(',')}))`);
      params.push(...types);
    }
    where.push(`(${tagClauses.join(' OR ')})`);
  }

  sql += ` WHERE ${where.join(' AND ')} ORDER BY h.sort_order, h.price`;

  const rows = db.prepare(sql).all(...params);
  return attachTags(rows);
}
