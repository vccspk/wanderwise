import config from './config.js';
import { cacheGet, cacheSet } from './travelpayouts.js';

const TP_BASE = 'https://api.travelpayouts.com';

// IATA city code → display name for the routes we feature.
const CITY_NAMES = {
  PAR: 'Paris', TYO: 'Tokyo', DPS: 'Bali', LON: 'London',
  FRA: 'Frankfurt', ROM: 'Rome', NAP: 'Naples', BUD: 'Budapest',
  AGP: 'Málaga', LCA: 'Larnaca', BCN: 'Barcelona', LIS: 'Lisbon',
  IST: 'Istanbul', DXB: 'Dubai', NYC: 'New York', BKK: 'Bangkok',
};

export function cityName(code) {
  return CITY_NAMES[String(code || '').toUpperCase()] || code;
}

// Affiliate booking deep link. Travelpayouts pays out when the click carries the
// partner marker, so we append it here (server-side, so the marker stays secret).
function bookingLink(link) {
  if (!link) return null;
  const url = `https://www.aviasales.com${link}`;
  const marker = config.travelpayoutsMarker;
  if (!marker) return url; // still works; just not attributed until a marker is set
  return url + (link.includes('?') ? '&' : '?') + 'marker=' + encodeURIComponent(marker);
}

async function tpPricesForDates({ origin, destination, currency, oneWay, limit }) {
  const token = config.travelpayoutsToken;
  if (!token) throw new Error('TRAVELPAYOUTS_TOKEN not set in server environment');

  const q = new URLSearchParams({
    origin,
    destination,
    currency,
    one_way: String(oneWay),
    sorting: 'price',
    limit: String(limit),
    unique: 'false',
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  try {
    const res = await fetch(`${TP_BASE}/aviasales/v3/prices_for_dates?${q}`, {
      headers: { Accept: 'application/json', 'X-Access-Token': token },
      signal: controller.signal,
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`Travelpayouts HTTP ${res.status}: ${body.slice(0, 200)}`);
    }
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } finally {
    clearTimeout(timer);
  }
}

function normalize(raw, { origin, destination, currency, oneWay }) {
  const code = raw.airline || '';
  return {
    origin: raw.origin || origin,
    destination: raw.destination || destination,
    originAirport: raw.origin_airport || null,
    destinationAirport: raw.destination_airport || null,
    price: Math.round(Number(raw.price) || 0),
    currency: currency.toUpperCase(),
    airline: code,
    // Travelpayouts hosts airline logos here.
    airlineLogo: code ? `https://pics.avs.io/120/60/${code}.png` : null,
    flightNumber: raw.flight_number || null,
    departureAt: raw.departure_at || null,
    returnAt: raw.return_at || null,
    transfers: Number.isFinite(raw.transfers) ? raw.transfers : 0,
    returnTransfers: Number.isFinite(raw.return_transfers) ? raw.return_transfers : null,
    duration: raw.duration ?? null,
    durationTo: raw.duration_to ?? null,
    durationBack: raw.duration_back ?? null,
    oneWay,
    bookingUrl: bookingLink(raw.link),
  };
}

// Full list of priced options for one route (used by the on-site detail view).
export async function getRouteOptions({ origin, destination, currency = 'usd', oneWay = false, limit = 8 }) {
  const key = `fl:${origin}:${destination}:${currency}:${oneWay}:${limit}`;
  const cached = cacheGet(key);
  if (cached) return { ...cached, cached: true };

  const raw = await tpPricesForDates({ origin, destination, currency, oneWay, limit });
  const options = raw
    .map((r) => normalize(r, { origin, destination, currency, oneWay }))
    .filter((o) => o.price > 0)
    .sort((a, b) => a.price - b.price);

  const payload = {
    origin,
    destination,
    destinationName: cityName(destination),
    currency: currency.toUpperCase(),
    oneWay,
    count: options.length,
    options,
  };
  cacheSet(key, payload);
  return { ...payload, cached: false };
}

// Cheapest option for each of several destinations (used by the homepage cards/chips).
export async function getDeals({ origin, destinations, currency = 'usd', oneWay = false }) {
  const deals = await Promise.all(
    destinations.map(async (destination) => {
      try {
        const { options } = await getRouteOptions({ origin, destination, currency, oneWay, limit: 1 });
        const top = options[0];
        return top ? { destinationName: cityName(destination), ...top } : null;
      } catch (err) {
        console.error(`flights deal ${origin}->${destination}:`, err.message);
        return null;
      }
    })
  );
  return deals.filter(Boolean);
}
