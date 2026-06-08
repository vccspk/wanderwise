import db from './db.js';
import config from './config.js';

const TP_BASE = 'https://api.travelpayouts.com';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

// Map our destination slugs to a Hotellook-resolvable city/region name.
// `query` is what we send to cache.json; fallbacks tried in order if empty.
const DESTINATION_MAP = {
  tokyo: { query: 'Tokyo', fallbacks: ['Tokyo, Japan'] },
  paris: { query: 'Paris', fallbacks: ['Paris, France'] },
  bali:  { query: 'Bali',  fallbacks: ['Denpasar', 'Ubud', 'Seminyak'] },
};

// Curated fallback imagery per city so cards always look premium even when a
// real hotel photo is unavailable. (cache.json does not return photos.)
const FALLBACK_IMAGES = {
  tokyo: [
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
  ],
  paris: [
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1555396273-19d4aebedb3d?auto=format&fit=crop&w=800&q=80',
  ],
  bali: [
    'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1585543805890-6051f7829f98?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=800&q=80',
  ],
};

export function isKnownDestination(slug) {
  return Object.prototype.hasOwnProperty.call(DESTINATION_MAP, slug);
}

export function daysBetween(checkIn, checkOut) {
  const a = new Date(checkIn + 'T00:00:00Z');
  const b = new Date(checkOut + 'T00:00:00Z');
  const n = Math.round((b - a) / 86_400_000);
  return n > 0 ? n : 1;
}

// ── Cache (SQLite-backed, survives restarts) ──────────────────────
export function cacheGet(key) {
  const row = db
    .prepare(`SELECT payload FROM api_cache WHERE cache_key = ? AND expires_at > datetime('now')`)
    .get(key);
  return row ? JSON.parse(row.payload) : null;
}

export function cacheSet(key, value) {
  const expires = new Date(Date.now() + CACHE_TTL_MS).toISOString().replace('T', ' ').slice(0, 19);
  db.prepare(
    `INSERT INTO api_cache (cache_key, payload, expires_at) VALUES (?, ?, ?)
     ON CONFLICT(cache_key) DO UPDATE SET payload=excluded.payload, expires_at=excluded.expires_at, created_at=datetime('now')`
  ).run(key, JSON.stringify(value), expires);
}

// ── Travelpayouts cache.json call ─────────────────────────────────
async function tpCacheJson({ location, checkIn, checkOut, adults, currency, limit }) {
  const token = config.travelpayoutsToken;
  if (!token) throw new Error('TRAVELPAYOUTS_TOKEN not set in server environment');

  const q = new URLSearchParams({
    location,
    checkIn,
    checkOut,
    adults: String(adults),
    currency,
    limit: String(limit),
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  try {
    const res = await fetch(`${TP_BASE}/hotellook/v2/cache.json?${q}`, {
      headers: { Accept: 'application/json', 'X-Access-Token': token },
      signal: controller.signal,
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`Travelpayouts HTTP ${res.status}: ${body.slice(0, 200)}`);
    }
    return res.json();
  } finally {
    clearTimeout(timer);
  }
}

// Build a Travelpayouts affiliate deep link for an editorial hotel (no hotelId).
// Attributed via the marker. Returns null if no marker is configured so the
// caller can fall back to a stored URL.
export function buildHotelAffiliateLink({ name, city, checkIn, checkOut, adults, currency = 'usd' }) {
  const marker = config.travelpayoutsMarker;
  if (!marker) return null;
  const base = process.env.TRAVELPAYOUTS_HOTEL_LINK_BASE || 'https://search.hotellook.com/hotels';
  const q = new URLSearchParams({ marker, language: 'en', currency });
  if (city) q.set('destination', city);
  if (name) q.set('query', city ? `${name}, ${city}` : name);
  if (checkIn) q.set('checkIn', checkIn);
  if (checkOut) q.set('checkOut', checkOut);
  if (adults) q.set('adults', String(adults));
  return `${base}?${q}`;
}

// Build a Travelpayouts affiliate deep link (attributed via marker).
function affiliateLink({ hotelId, checkIn, checkOut, adults, currency }) {
  const marker = config.travelpayoutsMarker;
  const q = new URLSearchParams({
    hotelId: String(hotelId),
    checkIn,
    checkOut,
    adults: String(adults),
    currency,
    locale: 'en',
  });
  if (marker) q.set('marker', marker);
  return `https://search.hotellook.com/hotels?${q}`;
}

function normalizeHotel(raw, { slug, index, nights, checkIn, checkOut, adults, currency }) {
  const total = Number(raw.priceFrom) || Number(raw.priceAvg) || 0;
  const perNight = total ? Math.round(total / nights) : 0;
  const pool = FALLBACK_IMAGES[slug] || [];
  return {
    id: raw.hotelId,
    name: raw.hotelName,
    stars: raw.stars || 0,
    pricePerNight: perNight,
    priceTotal: Math.round(total),
    currency: currency.toUpperCase(),
    nights,
    location: raw.location?.name || null,
    bookingUrl: affiliateLink({ hotelId: raw.hotelId, checkIn, checkOut, adults, currency }),
    // Real hotel photo when available; frontend falls back to `image` on error.
    photo: raw.hotelId
      ? `https://photo.hotellook.com/image_v2/limited/h${raw.hotelId}_1/800/520.auto`
      : null,
    image: pool[index % (pool.length || 1)] || null,
  };
}

// Public: fetch + normalize + cache live hotels for a destination.
export async function getLiveHotels({ slug, checkIn, checkOut, adults, currency, limit }) {
  const dest = DESTINATION_MAP[slug];
  if (!dest) throw new Error(`unknown destination: ${slug}`);

  const cacheKey = `tp:${slug}:${checkIn}:${checkOut}:${adults}:${currency}:${limit}`;
  const cached = cacheGet(cacheKey);
  if (cached) return { ...cached, cached: true };

  const nights = daysBetween(checkIn, checkOut);

  // Try the primary query, then fallbacks, until we get results.
  let rawList = [];
  for (const location of [dest.query, ...dest.fallbacks]) {
    rawList = await tpCacheJson({ location, checkIn, checkOut, adults, currency, limit });
    if (Array.isArray(rawList) && rawList.length) break;
  }
  if (!Array.isArray(rawList)) rawList = [];

  const hotels = rawList
    .map((raw, index) =>
      normalizeHotel(raw, { slug, index, nights, checkIn, checkOut, adults, currency })
    )
    .filter((h) => h.id && h.name)
    .sort((a, b) => a.pricePerNight - b.pricePerNight);

  const payload = {
    destination: slug,
    checkIn,
    checkOut,
    nights,
    adults,
    currency: currency.toUpperCase(),
    count: hotels.length,
    hotels,
  };

  cacheSet(cacheKey, payload);
  return { ...payload, cached: false };
}
