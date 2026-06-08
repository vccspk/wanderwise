# Wanderwise — one container, one process: the Express API serves the JSON
# endpoints AND the static frontend in public/. Build from the repo root:
#
#   docker build -t wanderwise .
#   docker run -p 4000:4000 --env-file server/.env -v wanderwise-data:/data wanderwise
#
# syntax=docker/dockerfile:1

# ── deps: install production dependencies (compiles better-sqlite3) ──
FROM node:20-bookworm-slim AS deps
WORKDIR /app/server
# Toolchain for building better-sqlite3 from source if no prebuilt binary matches.
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev

# ── runtime: lean image with just the app + installed modules ──
FROM node:20-bookworm-slim AS runtime
ENV NODE_ENV=production \
    PORT=4000 \
    DATABASE_PATH=/data/wanderwise.db \
    PUBLIC_DIR=/app/public
WORKDIR /app

COPY --from=deps /app/server/node_modules ./server/node_modules
COPY server ./server
COPY public ./public

# Persistent location for the SQLite file. Mount a named volume / disk at /data
# in production so the database survives container restarts and redeploys.
RUN mkdir -p /data && chown -R node:node /data /app
USER node

EXPOSE 4000

# Liveness: hit the app's own health endpoint (Node 20 has global fetch).
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||4000)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# Seed once if the DB is empty, then start. `exec` so SIGTERM reaches Node and
# the graceful-shutdown handler runs.
CMD ["sh", "-c", "node server/src/ensure-seed.js && exec node server/src/server.js"]
