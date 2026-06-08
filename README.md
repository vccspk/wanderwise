# Wanderwise

The editorial hotel index — a static frontend backed by a small Express + SQLite
API. The two ship as **one unified app**: the API server also serves the static
site, so there's a single origin, no CORS in production, and one thing to deploy.

```
wanderwise/
├── public/            # static frontend (HTML, CSS, JS, assets) — the web root
├── server/            # Express + better-sqlite3 API (also serves public/)
│   ├── src/
│   └── data/          # local SQLite file (gitignored)
├── build-pages.mjs    # regenerates the shared/legal pages in public/
├── Dockerfile         # unified production image
└── docker-compose.yml # one-command local/single-host deploy
```

## Run it locally

```bash
npm run setup                       # installs server deps
cp server/.env.example server/.env  # then set ADMIN_KEY + JWT_SECRET
npm run seed                        # load destinations + hotels
npm start                           # → http://localhost:4000
```

`npm run dev` runs with auto-reload. `npm test` runs the API integration suite.
The site and the API are both served from `http://localhost:4000`.

> The frontend (`public/config.js`) defaults to calling the API on the **same
> origin** it was served from, so it just works in the unified setup. Opening the
> HTML files directly via `file://` falls back to `http://localhost:4000`.

## Configuration

All config lives in `server/.env` (see `server/.env.example` for the full list
and `server/README.md` for details). The two that **must** be set for a
production (`NODE_ENV=production`) deploy:

| Var          | Why                                                          |
| ------------ | ------------------------------------------------------------ |
| `JWT_SECRET` | Signs user sessions. ≥16 random chars. Server won't boot without it in prod. |
| `ADMIN_KEY`  | Gates `/api/admin/*`. Server won't boot with the placeholder in prod. |

Generate strong values, e.g.: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

Optional but recommended in production: `TRUST_PROXY=1` (behind a load balancer,
for correct client IPs) and `TRAVELPAYOUTS_TOKEN` / `TRAVELPAYOUTS_MARKER` for
live flight prices + commission attribution.

## Deploy with Docker

The `Dockerfile` builds a single image running both the API and the frontend.
SQLite data lives on a volume mounted at `/data` so it survives restarts.

```bash
cp server/.env.example server/.env   # set real ADMIN_KEY + JWT_SECRET
docker compose up --build            # → http://localhost:4000
```

Or without compose:

```bash
docker build -t wanderwise .
docker run -p 4000:4000 --env-file server/.env -v wanderwise-data:/data wanderwise
```

On first boot the container seeds the database if it's empty; subsequent boots
leave your data alone.

### Hosting it

Because the database is a local SQLite **file**, the backend needs a host that
gives you a persistent disk and a single long-running instance — **not** a
serverless/edge platform. Good fits: a small VPS, Render, Railway, or Fly.io.
On those, deploy the Docker image and attach a persistent disk mounted at
`/data`. (GitHub Pages can't run this — it only serves static files, so the
API, login, search, and tracking wouldn't work there.)

See `server/README.md` for the full API reference.
