-- Wanderwise schema. Idempotent: safe to run on every boot.

PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS destinations (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT    NOT NULL UNIQUE,
  name        TEXT    NOT NULL,          -- "Tokyo"
  country     TEXT    NOT NULL,          -- "Japan"
  region      TEXT    NOT NULL,          -- "Asia"
  status      TEXT    NOT NULL DEFAULT 'coming_soon'
              CHECK (status IN ('live', 'coming_soon')),
  headline    TEXT,                      -- page header e.g. "Tokyo, Curated"
  blurb       TEXT,                      -- intro paragraph
  hero_image  TEXT,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS hotels (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  destination_id INTEGER NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
  name           TEXT    NOT NULL,
  price          INTEGER NOT NULL,        -- nightly starting rate, whole units
  currency       TEXT    NOT NULL DEFAULT 'USD',
  stars          INTEGER NOT NULL DEFAULT 5 CHECK (stars BETWEEN 1 AND 5),
  budget_tier    TEXT    NOT NULL
                 CHECK (budget_tier IN ('budget', 'mid', 'upper', 'luxury')),
  why            TEXT    NOT NULL,        -- editorial one-liner
  image          TEXT,
  booking_url    TEXT,
  sort_order     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at     TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_hotels_destination ON hotels(destination_id);
CREATE INDEX IF NOT EXISTS idx_hotels_budget      ON hotels(budget_tier);

-- Many-to-many tags. kind = 'vibe' | 'type'.
CREATE TABLE IF NOT EXISTS hotel_tags (
  hotel_id INTEGER NOT NULL REFERENCES hotels(id) ON DELETE CASCADE,
  kind     TEXT    NOT NULL CHECK (kind IN ('vibe', 'type')),
  value    TEXT    NOT NULL,
  PRIMARY KEY (hotel_id, kind, value)
);

CREATE INDEX IF NOT EXISTS idx_tags_lookup ON hotel_tags(kind, value);

-- Registered user accounts (password auth).
CREATE TABLE IF NOT EXISTS users (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  email          TEXT NOT NULL UNIQUE,        -- stored lowercased
  name           TEXT NOT NULL,
  password_hash  TEXT NOT NULL,               -- bcrypt
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  last_login_at  TEXT
);

-- Waitlist for coming-soon destinations.
CREATE TABLE IF NOT EXISTS waitlist (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  email             TEXT NOT NULL,
  destination_slug  TEXT,                 -- which destination they want
  created_at        TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (email, destination_slug)
);

-- General newsletter subscribers.
CREATE TABLE IF NOT EXISTS newsletter (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  email       TEXT NOT NULL UNIQUE,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Analytics event stream.
-- type = 'page_view' | 'search' | 'affiliate_click'
CREATE TABLE IF NOT EXISTS events (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  type              TEXT NOT NULL,
  hotel_id          INTEGER REFERENCES hotels(id) ON DELETE SET NULL,
  destination_slug  TEXT,
  path              TEXT,
  referrer          TEXT,
  meta              TEXT,                 -- JSON blob (search filters, etc.)
  user_agent        TEXT,
  ip_hash           TEXT,                 -- coarse, privacy-preserving
  created_at        TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_events_type    ON events(type);
CREATE INDEX IF NOT EXISTS idx_events_hotel   ON events(hotel_id);
CREATE INDEX IF NOT EXISTS idx_events_created ON events(created_at);

-- Response cache for external APIs (Travelpayouts). Keyed by request signature.
CREATE TABLE IF NOT EXISTS api_cache (
  cache_key   TEXT PRIMARY KEY,
  payload     TEXT NOT NULL,           -- JSON
  expires_at  TEXT NOT NULL,           -- ISO datetime
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_api_cache_expires ON api_cache(expires_at);
