import Database from 'better-sqlite3';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './config.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const dbPath = resolve(process.cwd(), config.databasePath);

// Ensure the parent directory exists before opening the file.
mkdirSync(dirname(dbPath), { recursive: true });

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
// Wait (rather than instantly erroring) if another connection holds a write
// lock — keeps concurrent writes from throwing SQLITE_BUSY under light load.
db.pragma('busy_timeout = 5000');

// Apply the schema (idempotent — uses IF NOT EXISTS throughout).
const schema = readFileSync(resolve(__dirname, 'schema.sql'), 'utf8');
db.exec(schema);

// Delete expired API-cache rows. Cheap; call periodically + on boot so the
// cache table doesn't grow without bound.
const _purgeCache = db.prepare(`DELETE FROM api_cache WHERE expires_at <= datetime('now')`);
export function purgeExpiredCache() {
  try {
    return _purgeCache.run().changes;
  } catch {
    return 0;
  }
}
purgeExpiredCache();

let _closed = false;
export function closeDb() {
  if (_closed) return;
  _closed = true;
  try {
    db.pragma('wal_checkpoint(TRUNCATE)');
  } catch { /* best effort */ }
  db.close();
}

export default db;
