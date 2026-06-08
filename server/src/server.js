import { createApp } from './app.js';
import config from './config.js';
import { closeDb, purgeExpiredCache } from './db.js';

const app = createApp();
const server = app.listen(config.port, () => {
  console.log(`Wanderwise API listening on http://localhost:${config.port}  [${config.env}]`);
  console.log(`  Health:  GET  /api/health`);
  console.log(`  Search:  GET  /api/search?destination=tokyo&budget=mid`);
  console.log(`  Auth:    POST /api/auth/register | /api/auth/login`);
  console.log(`  Admin:   send header x-admin-key: <ADMIN_KEY>`);
});

// Sweep expired cache rows hourly so the table stays small over long uptimes.
const cacheSweep = setInterval(() => purgeExpiredCache(), 60 * 60 * 1000);
cacheSweep.unref(); // don't keep the process alive just for this

// ── Graceful shutdown ─────────────────────────────────────────────
let shuttingDown = false;
function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`\n${signal} received — shutting down…`);

  clearInterval(cacheSweep);

  // Stop accepting connections, then close the DB.
  const done = () => {
    closeDb();
    console.log('Closed HTTP server and database. Bye.');
    process.exit(0);
  };
  server.close(done);

  // Force-exit if connections don't drain in time.
  setTimeout(() => {
    console.error('Shutdown timed out — forcing exit.');
    process.exit(1);
  }, 10_000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
