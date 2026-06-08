import { Router } from 'express';
import { getLiveHotels, isKnownDestination } from '../travelpayouts.js';
import { getRouteOptions, getDeals } from '../flights.js';
import { IATA_RE, DATE_RE } from '../lib/validate.js';

const router = Router();

function defaultDates() {
  const inDate = new Date(Date.now() + 30 * 86_400_000); // 30 days out
  const outDate = new Date(inDate.getTime() + 2 * 86_400_000); // 2 nights
  const fmt = (d) => d.toISOString().slice(0, 10);
  return { checkIn: fmt(inDate), checkOut: fmt(outDate) };
}

// GET /api/live/hotels?destination=tokyo&checkIn=&checkOut=&adults=2&currency=usd&limit=12
router.get('/live/hotels', async (req, res) => {
  const slug = String(req.query.destination || '').toLowerCase();
  if (!isKnownDestination(slug)) {
    return res.status(400).json({ error: 'unknown or unsupported destination' });
  }

  const defs = defaultDates();
  const checkIn = DATE_RE.test(req.query.checkIn) ? req.query.checkIn : defs.checkIn;
  const checkOut = DATE_RE.test(req.query.checkOut) ? req.query.checkOut : defs.checkOut;

  if (new Date(checkOut) <= new Date(checkIn)) {
    return res.status(400).json({ error: 'checkOut must be after checkIn' });
  }

  const adults = Math.min(Math.max(parseInt(req.query.adults) || 2, 1), 6);
  const currency = /^[a-zA-Z]{3}$/.test(req.query.currency) ? req.query.currency.toLowerCase() : 'usd';
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 12, 1), 30);

  try {
    const data = await getLiveHotels({ slug, checkIn, checkOut, adults, currency, limit });
    res.json(data);
  } catch (err) {
    console.error('live hotels error:', err.message);
    res.status(502).json({ error: 'could not fetch live hotel prices', detail: err.message });
  }
});

// GET /api/live/flights
//   Batch (homepage cards/chips):  ?origin=LON&destinations=PAR,TYO,DPS&currency=usd&oneWay=false
//   Single route (detail view):    ?origin=LON&destination=TYO&limit=8&oneWay=false
router.get('/live/flights', async (req, res) => {
  const origin = String(req.query.origin || 'LON').toUpperCase();
  if (!IATA_RE.test(origin)) {
    return res.status(400).json({ error: 'origin must be a 3-letter IATA code' });
  }
  const currency = /^[a-zA-Z]{3}$/.test(req.query.currency) ? req.query.currency.toLowerCase() : 'usd';
  const oneWay = req.query.oneWay === 'true' || req.query.one_way === 'true';

  try {
    if (req.query.destinations) {
      const destinations = String(req.query.destinations)
        .toUpperCase()
        .split(',')
        .map((s) => s.trim())
        .filter((s) => IATA_RE.test(s))
        .slice(0, 8);
      if (!destinations.length) {
        return res.status(400).json({ error: 'no valid IATA destinations' });
      }
      const deals = await getDeals({ origin, destinations, currency, oneWay });
      return res.json({ origin, currency: currency.toUpperCase(), oneWay, count: deals.length, deals });
    }

    const destination = String(req.query.destination || '').toUpperCase();
    if (!IATA_RE.test(destination)) {
      return res.status(400).json({ error: 'destination must be a 3-letter IATA code' });
    }
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 8, 1), 30);
    const data = await getRouteOptions({ origin, destination, currency, oneWay, limit });
    res.json(data);
  } catch (err) {
    console.error('live flights error:', err.message);
    res.status(502).json({ error: 'could not fetch live flight prices', detail: err.message });
  }
});

export default router;
