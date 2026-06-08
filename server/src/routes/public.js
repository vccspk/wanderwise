import { Router } from 'express';
import {
  listDestinations,
  getDestination,
  listHotels,
  getHotelById,
  searchHotels,
} from '../repo.js';

const router = Router();

// GET /api/destinations            → all destinations (+ hotel_count)
// GET /api/destinations?status=live → only live ones
router.get('/destinations', (req, res) => {
  const { status } = req.query;
  if (status && !['live', 'coming_soon'].includes(status)) {
    return res.status(400).json({ error: 'status must be "live" or "coming_soon"' });
  }
  res.json({ destinations: listDestinations({ status }) });
});

// GET /api/destinations/:slug → one destination with its hotels
router.get('/destinations/:slug', (req, res) => {
  const dest = getDestination(req.params.slug);
  if (!dest) return res.status(404).json({ error: 'destination not found' });
  res.json({ ...dest, hotels: listHotels({ destinationSlug: dest.slug }) });
});

// GET /api/hotels             → all hotels
// GET /api/hotels?destination=tokyo
router.get('/hotels', (req, res) => {
  const { destination } = req.query;
  res.json({ hotels: listHotels({ destinationSlug: destination }) });
});

// GET /api/hotels/:id → single hotel
router.get('/hotels/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'invalid id' });
  const hotel = getHotelById(id);
  if (!hotel) return res.status(404).json({ error: 'hotel not found' });
  res.json(hotel);
});

// GET /api/search?destination=tokyo&budget=mid&vibe=romance,chill&type=hotel&maxPrice=500
router.get('/search', (req, res) => {
  const { destination, budget, vibe, type, maxPrice } = req.query;

  if (budget && !['budget', 'mid', 'upper', 'luxury'].includes(budget)) {
    return res.status(400).json({ error: 'invalid budget tier' });
  }

  const csv = (v) =>
    typeof v === 'string'
      ? v.split(',').map((s) => s.trim()).filter((s) => s && s !== 'any')
      : [];

  const results = searchHotels({
    destination: destination || undefined,
    budget: budget || undefined,
    vibes: csv(vibe),
    types: csv(type),
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
  });

  res.json({ count: results.length, hotels: results });
});

export default router;
