// Integration tests for the Wanderwise API.
// Runs against a throwaway SQLite file on an ephemeral port. No external network
// calls are exercised (the live Travelpayouts routes are not hit here).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';

// Configure the environment BEFORE importing anything that reads config.
const TEST_DB = `./data/test-${Date.now()}-${Math.random().toString(16).slice(2)}.db`;
process.env.NODE_ENV = 'test';
process.env.DATABASE_PATH = TEST_DB;
process.env.ADMIN_KEY = 'test-admin-key-abcdefghijklmnop';
process.env.JWT_SECRET = 'test-jwt-secret-abcdefghijklmnop';
process.env.CORS_ORIGIN = '*';
process.env.TRAVELPAYOUTS_TOKEN = '';

const { createApp } = await import('../src/app.js');
await import('../src/seed.js'); // populate destinations + hotels into the test DB
const { closeDb } = await import('../src/db.js');

let server;
let base;

before(async () => {
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      base = `http://127.0.0.1:${server.address().port}`;
      resolve();
    });
  });
});

after(async () => {
  await new Promise((r) => server.close(r));
  closeDb();
  for (const ext of ['', '-wal', '-shm']) {
    try { rmSync(TEST_DB + ext, { force: true }); } catch { /* ignore */ }
  }
});

// Small helpers.
const get = (p, opts) => fetch(base + p, opts);
const postJson = (p, body, headers = {}) =>
  fetch(base + p, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });

const uniqueEmail = (tag) => `${tag}-${Math.random().toString(16).slice(2)}@example.com`;

// ── Health ────────────────────────────────────────────────────────
test('GET /api/health → ok + db', async () => {
  const res = await get('/api/health');
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.db, true);
});

test('hides x-powered-by header', async () => {
  const res = await get('/api/health');
  assert.equal(res.headers.get('x-powered-by'), null);
});

test('sets a security header (helmet)', async () => {
  const res = await get('/api/health');
  assert.ok(res.headers.get('x-content-type-options'), 'expected x-content-type-options');
});

// ── Destinations / hotels ─────────────────────────────────────────
test('GET /api/destinations → list with hotel_count', async () => {
  const res = await get('/api/destinations');
  const body = await res.json();
  assert.ok(Array.isArray(body.destinations));
  assert.ok(body.destinations.length >= 3);
  const tokyo = body.destinations.find((d) => d.slug === 'tokyo');
  assert.ok(tokyo);
  assert.ok(tokyo.hotel_count > 0);
});

test('GET /api/destinations?status=live → only live', async () => {
  const res = await get('/api/destinations?status=live');
  const body = await res.json();
  assert.ok(body.destinations.every((d) => d.status === 'live'));
});

test('GET /api/destinations?status=bogus → 400', async () => {
  const res = await get('/api/destinations?status=bogus');
  assert.equal(res.status, 400);
});

test('GET /api/destinations/:slug → hotels included; unknown → 404', async () => {
  const ok = await get('/api/destinations/tokyo');
  assert.equal(ok.status, 200);
  const body = await ok.json();
  assert.equal(body.slug, 'tokyo');
  assert.ok(Array.isArray(body.hotels) && body.hotels.length > 0);

  const missing = await get('/api/destinations/atlantis');
  assert.equal(missing.status, 404);
});

test('GET /api/hotels/:id → 200, 404, and 400 on bad id', async () => {
  const list = await (await get('/api/hotels?destination=tokyo')).json();
  const id = list.hotels[0].id;

  const one = await get(`/api/hotels/${id}`);
  assert.equal(one.status, 200);
  const hotel = await one.json();
  assert.equal(hotel.id, id);
  assert.ok(Array.isArray(hotel.vibes));

  assert.equal((await get('/api/hotels/99999999')).status, 404);
  assert.equal((await get('/api/hotels/abc')).status, 400);
});

test('GET /api/search → budget filter + validation', async () => {
  const res = await get('/api/search?destination=tokyo&budget=mid');
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.count, body.hotels.length);
  assert.ok(body.hotels.every((h) => h.budget_tier === 'mid'));

  assert.equal((await get('/api/search?budget=ultra')).status, 400);
});

// ── Signups ───────────────────────────────────────────────────────
test('POST /api/waitlist → 201, idempotent, validates', async () => {
  const email = uniqueEmail('wait');
  const a = await postJson('/api/waitlist', { email, destination: 'kyoto' });
  assert.equal(a.status, 201);
  // Duplicate is treated as success.
  const b = await postJson('/api/waitlist', { email, destination: 'kyoto' });
  assert.equal(b.status, 201);

  assert.equal((await postJson('/api/waitlist', { email: 'nope' })).status, 400);
  assert.equal((await postJson('/api/waitlist', { email, destination: 'atlantis' })).status, 400);
});

test('POST /api/newsletter → 201 + validation', async () => {
  const res = await postJson('/api/newsletter', { email: uniqueEmail('news') });
  assert.equal(res.status, 201);
  assert.equal((await postJson('/api/newsletter', { email: 'bad' })).status, 400);
});

// ── Tracking ──────────────────────────────────────────────────────
test('POST /api/track → 204 on valid, 400 on bad type', async () => {
  const ok = await postJson('/api/track', { type: 'page_view', path: '/x' });
  assert.equal(ok.status, 204);
  assert.equal((await postJson('/api/track', { type: 'nope' })).status, 400);
});

// ── Error handling ────────────────────────────────────────────────
test('unknown /api route → 404 JSON', async () => {
  const res = await get('/api/does-not-exist');
  assert.equal(res.status, 404);
  assert.equal((await res.json()).error, 'not found');
});

test('malformed JSON body → 400', async () => {
  const res = await fetch(base + '/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{ not json',
  });
  assert.equal(res.status, 400);
});

// ── Auth ──────────────────────────────────────────────────────────
test('auth: register → login → me lifecycle', async () => {
  const email = uniqueEmail('user');
  const password = 'supersecret123';

  const reg = await postJson('/api/auth/register', { name: 'Test User', email, password });
  assert.equal(reg.status, 201);
  const regBody = await reg.json();
  assert.ok(regBody.token);
  assert.equal(regBody.user.email, email);
  assert.equal(regBody.user.name, 'Test User');
  assert.ok(!('password_hash' in regBody.user));

  // Duplicate registration → 409
  assert.equal((await postJson('/api/auth/register', { email, password })).status, 409);

  // Weak password / bad email → 400
  assert.equal((await postJson('/api/auth/register', { email: uniqueEmail('u'), password: 'short' })).status, 400);
  assert.equal((await postJson('/api/auth/register', { email: 'bad', password })).status, 400);

  // Login: success, wrong password, unknown user
  const login = await postJson('/api/auth/login', { email, password });
  assert.equal(login.status, 200);
  const token = (await login.json()).token;
  assert.ok(token);

  assert.equal((await postJson('/api/auth/login', { email, password: 'wrongpass1' })).status, 401);
  assert.equal((await postJson('/api/auth/login', { email: uniqueEmail('ghost'), password })).status, 401);

  // /me requires a valid token
  assert.equal((await get('/api/auth/me')).status, 401);
  assert.equal((await get('/api/auth/me', { headers: { Authorization: 'Bearer garbage' } })).status, 401);

  const me = await get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } });
  assert.equal(me.status, 200);
  assert.equal((await me.json()).user.email, email);
});

// ── Admin auth ────────────────────────────────────────────────────
test('admin: requires the correct x-admin-key', async () => {
  assert.equal((await get('/api/admin/hotels')).status, 401);
  assert.equal((await get('/api/admin/hotels', { headers: { 'x-admin-key': 'wrong' } })).status, 401);

  const ok = await get('/api/admin/hotels', { headers: { 'x-admin-key': process.env.ADMIN_KEY } });
  assert.equal(ok.status, 200);
  assert.ok(Array.isArray((await ok.json()).hotels));
});

test('admin: paginated reads return totals', async () => {
  const res = await get('/api/admin/waitlist?limit=1', { headers: { 'x-admin-key': process.env.ADMIN_KEY } });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(typeof body.total, 'number');
  assert.equal(body.limit, 1);
  assert.ok(body.waitlist.length <= 1);
});
