// Seed the database with initial content, but ONLY if it's empty. Safe to run
// on every container start: an already-populated DB (including any admin edits)
// is left untouched. Run an explicit `npm run seed` to force a re-seed.
import db from './db.js';

const { c } = db.prepare('SELECT COUNT(*) AS c FROM destinations').get();

if (c === 0) {
  console.log('[ensure-seed] empty database — loading initial content…');
  await import('./seed.js');
} else {
  console.log(`[ensure-seed] ${c} destinations already present — skipping seed.`);
}
