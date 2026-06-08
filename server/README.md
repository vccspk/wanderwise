# Wanderwise API

Backend for the Wanderwise editorial hotel index. Node + Express + SQLite
(`better-sqlite3`). Zero external services — the database is a single file.

Hardened for production: `helmet` security headers, per-route rate limiting,
request logging (`morgan`), JWT password auth, graceful shutdown, and an
integration test suite.

## Quick start

```bash
cd server
npm install
cp .env.example .env        # then edit ADMIN_KEY + JWT_SECRET
npm run seed                # load destinations + hotels
npm start                   # http://localhost:4000
npm test                    # run the integration suite
```

`npm run dev` runs with `--watch` for auto-reload. `npm run reset` wipes and
re-seeds the content tables. `npm test` runs against a throwaway DB and never
touches your dev data or external APIs.

## Environment (`.env`)

| Var              | Purpose                                                        |
| ---------------- | -------------------------------------------------------------- |
| `PORT`           | Port to listen on (default 4000)                               |
| `DATABASE_PATH`  | SQLite file path (default `./data/wanderwise.db`)              |
| `ADMIN_KEY`      | Secret for `/api/admin/*`, sent as `x-admin-key` header        |
| `JWT_SECRET`     | Secret used to sign user session tokens (≥16 chars)            |
| `JWT_EXPIRES_IN` | Login lifetime, e.g. `30d` (default `30d`)                     |
| `CORS_ORIGIN`    | Comma-separated allowed origins, or `*`                        |
| `TRUST_PROXY`    | Proxy hops in front of the app (`false`, `1`, …) for real IPs  |

Config is centralized and validated in `src/config.js`. In `production`
(`NODE_ENV=production`) the server refuses to boot without a real `ADMIN_KEY`
and `JWT_SECRET`. In development, a placeholder `ADMIN_KEY` disables the admin
routes and a missing `JWT_SECRET` falls back to an ephemeral per-run secret.

## Security & limits

- **Helmet** sets standard security headers; `x-powered-by` is removed.
- **Rate limiting**: a broad cap across `/api`, a tight cap on `/api/auth/*`
  (brute-force defence), and a moderate cap on unauthenticated writes
  (`/api/waitlist`, `/api/newsletter`, `/api/track`).
- **Passwords** are hashed with bcrypt; login responses are uniform so they
  don't reveal which emails are registered.
- **Graceful shutdown** on SIGINT/SIGTERM drains connections and checkpoints
  the WAL before exit. Expired cache rows are swept hourly.

## Data model

- **destinations** — `live` or `coming_soon`, with headline/blurb/hero image
- **hotels** — belong to a destination; price, stars, budget tier, editorial
  "why", image, affiliate URL
- **hotel_tags** — `vibe` (adventure/romance/chill/culture/wellness) and
  `type` (hotel/villa/resort/boutique/ryokan) tags, many-to-many
- **waitlist / newsletter** — captured emails (deduped)
- **users** — registered accounts (email, name, bcrypt password hash)
- **events** — analytics stream: `page_view`, `search`, `affiliate_click`
- **api_cache** — TTL'd cache for external (Travelpayouts) responses

Budget tiers are derived from price: `budget` <$200, `mid` <$500,
`upper` <$900, `luxury` $900+.

## Public endpoints

| Method | Path                          | Description                              |
| ------ | ----------------------------- | ---------------------------------------- |
| GET    | `/api/health`                 | Liveness check                           |
| GET    | `/api/destinations`           | All destinations (`?status=live`)        |
| GET    | `/api/destinations/:slug`     | One destination + its hotels             |
| GET    | `/api/hotels`                 | All hotels (`?destination=tokyo`)        |
| GET    | `/api/hotels/:id`             | Single hotel                             |
| GET    | `/api/search`                 | Filtered search (see below)              |
| POST   | `/api/waitlist`               | `{ email, destination }`                 |
| POST   | `/api/newsletter`             | `{ email }`                              |
| POST   | `/api/track`                  | Log an analytics event (returns 204)     |
| GET    | `/api/go/:hotelId`            | Log affiliate click, then 302 to booking |

### Auth

| Method | Path                  | Description                                  |
| ------ | --------------------- | -------------------------------------------- |
| POST   | `/api/auth/register`  | `{ name, email, password }` → `{ token, user }` |
| POST   | `/api/auth/login`     | `{ email, password }` → `{ token, user }`    |
| GET    | `/api/auth/me`        | Current user (requires bearer token)         |
| POST   | `/api/auth/logout`    | No-op for stateless tokens (client drops it) |

Passwords must be 8–72 characters. On success you get a signed JWT — send it as
`Authorization: Bearer <token>` to access protected routes. The frontend stores
it in `localStorage` (`ww:token`) alongside the cached user (`ww:user`).

```bash
curl -X POST localhost:4000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"Jane","email":"jane@example.com","password":"hunter2hunter2"}'
```

### Search

```
GET /api/search?destination=tokyo&budget=mid&vibe=romance,chill&type=hotel&maxPrice=500
```

All params optional. `vibe`/`type` are comma-separated and match ANY value.
Only hotels in `live` destinations are returned.

### Tracking

```js
// page view
fetch('/api/track', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ type: 'page_view', destination: 'tokyo', path: location.pathname }),
});
```

For affiliate links, point the button at `/api/go/<hotelId>` instead of the raw
Booking.com URL — the click is logged and the user is redirected. IPs are stored
only as a salted, truncated hash.

## Admin endpoints

All require header `x-admin-key: <ADMIN_KEY>`.

| Method | Path                              | Description                  |
| ------ | --------------------------------- | ---------------------------- |
| GET    | `/api/admin/hotels`               | All hotels                   |
| POST   | `/api/admin/hotels`               | Create hotel                 |
| PATCH  | `/api/admin/hotels/:id`           | Update hotel (partial)       |
| DELETE | `/api/admin/hotels/:id`           | Delete hotel                 |
| POST   | `/api/admin/destinations`         | Create destination           |
| PATCH  | `/api/admin/destinations/:slug`   | Update destination           |
| DELETE | `/api/admin/destinations/:slug`   | Delete destination + hotels  |
| GET    | `/api/admin/waitlist`             | Waitlist signups (paginated) |
| GET    | `/api/admin/newsletter`           | Newsletter subs (paginated)  |
| GET    | `/api/admin/users`                | Registered users (paginated) |
| GET    | `/api/admin/analytics?days=30`    | Aggregated metrics           |

Paginated reads accept `?limit=` (1–500, default 100) and `?offset=`, and
return `{ total, limit, offset, … }`.

Create-hotel body example:

```json
{
  "destination_slug": "tokyo",
  "name": "New Hotel",
  "price": 300,
  "stars": 5,
  "why": "One-line editorial pitch.",
  "image": "https://...",
  "booking_url": "https://www.booking.com/...",
  "vibes": ["romance", "culture"],
  "types": ["hotel"]
}
```

## Serving the frontend

This server also serves the static site in `../public` (see `app.js`): the API
and the frontend run as one process on one origin. The frontend's
`public/config.js` therefore calls the API on the **same origin** by default —
no CORS, nothing to configure. Set `PUBLIC_DIR` to override where static files
are served from (the Docker image sets it to `/app/public`).

To go fully dynamic, fetch from the API on a destination page:

```js
const res = await fetch(`/api/destinations/${slug}`);
const { hotels } = await res.json();
// render hotels into .hotels-grid
```

And point each "Check Price on Booking.com" `href` at `/api/go/${hotel.id}` to
capture the click before redirecting.

See the repo-root `README.md` for running and deploying the unified app.
