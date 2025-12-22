# LingoArab API

Production-ready backend monorepo service for LingoArab built with Node.js, TypeScript, Express, Prisma, PostgreSQL, and Redis.

## Prerequisites
- Docker & Docker Compose
- Node.js 20+ (only needed if running outside Docker)

## Environment
Copy `.env.example` from the repository root to `.env` and adjust values as needed.

```bash
cp ../.env.example ../.env
```

Key variables:
- `DATABASE_URL`: PostgreSQL connection string (Docker uses service name `postgres`).
- `REDIS_URL`: Redis connection string (Docker uses service name `redis`).
- `PORT`: API port (default `3001`).
- `CORS_ORIGIN`: Comma-separated list of allowed origins in production.

## Development (Docker)
```bash
docker compose up -d --build
docker compose exec api npm run prisma:generate
docker compose exec api npx prisma migrate dev --name init
curl http://127.0.0.1:3001/health
```

## Production (Docker)
```bash
docker compose -f docker-compose.production.yml up -d --build
docker compose -f docker-compose.production.yml exec api npm run prisma:generate
docker compose -f docker-compose.production.yml exec api npx prisma migrate deploy
curl http://127.0.0.1:3001/health
```

## Scripts
- `npm run dev` – Start development server with auto-reload.
- `npm run build` – Compile TypeScript to JavaScript.
- `npm run start` – Run compiled server.
- `npm run lint` – Lint TypeScript files.
- `npm run format` – Format code with Prettier.
- `npm run prisma:generate` – Generate Prisma client.
- `npm run prisma:migrate:dev` – Run Prisma migrations in development.
- `npm run prisma:migrate:deploy` – Apply migrations in production.

## API
- `GET /health` – Checks connectivity to PostgreSQL and Redis.

## Notes
- Helmet is enabled for basic security headers.
- Error responses follow `{ ok: false, error: { code, message, details? } }`.
