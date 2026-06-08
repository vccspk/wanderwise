import { Router } from 'express';
import db from '../db.js';
import { getDestination } from '../repo.js';
import { isValidEmail, normalizeEmail } from '../lib/validate.js';

const router = Router();

// POST /api/waitlist  { email, destination }
// Joins the waitlist for a (usually coming-soon) destination.
router.post('/waitlist', (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const destination = req.body?.destination
    ? String(req.body.destination).trim().toLowerCase()
    : null;

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'a valid email is required' });
  }
  if (destination && !getDestination(destination)) {
    return res.status(400).json({ error: 'unknown destination' });
  }

  try {
    db.prepare(
      'INSERT INTO waitlist (email, destination_slug) VALUES (?, ?)'
    ).run(email, destination);
  } catch (err) {
    // UNIQUE(email, destination_slug) → already signed up. Treat as success.
    if (!String(err.message).includes('UNIQUE')) throw err;
  }

  res.status(201).json({ ok: true, email, destination });
});

// POST /api/newsletter  { email }
router.post('/newsletter', (req, res) => {
  const email = normalizeEmail(req.body?.email);
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'a valid email is required' });
  }

  try {
    db.prepare('INSERT INTO newsletter (email) VALUES (?)').run(email);
  } catch (err) {
    if (!String(err.message).includes('UNIQUE')) throw err;
  }

  res.status(201).json({ ok: true, email });
});

export default router;
