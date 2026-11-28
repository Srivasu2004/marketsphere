# MarketSphere

Multi-vendor commerce, inventory and order platform starter implementation.

## Stack
- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS
- Business API: Node.js, Express, TypeScript, PostgreSQL
- Domain/analytics service: FastAPI, Pydantic
- Cache/jobs: Redis + BullMQ
- Tests: Jest/Supertest (API), Vitest/Testing Library (frontend), Playwright (e2e)
- DevOps: Docker Compose + GitHub Actions

## Roles
`customer`, `seller`, `warehouse_operator`, `support_agent`, `marketplace_admin`

## Quick start (Docker)
1. Copy `.env.example` to `.env`.
2. Run `docker compose up --build`.
3. API health: http://localhost:4000/health
4. Python service health: http://localhost:8000/health
5. PostgreSQL: localhost:5432

The frontend source is in `frontend/`. Run it locally with `cd frontend && npm install && npm run dev`.
The API source is in `backend/`. Run it locally with `cd backend && npm install && npm run dev`.

## Important implementation notes
- This is a runnable foundation, not a payment-provider integration. Payment is represented by a safe sandbox/mock adapter; connect a provider only after configuring its credentials and webhooks.
- The API validates inputs on the server. Never trust frontend prices, roles, inventory quantities, or order totals.
- JWT signing secret and database credentials must be changed outside local development.
- Apply `database/schema.sql` to PostgreSQL. The API's Docker startup runs the schema automatically.

## Main API routes
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/products`, `POST /api/products` (seller/admin)
- `POST /api/cart/items`, `GET /api/cart`
- `POST /api/orders` (creates order transactionally and reserves stock)
- `GET /api/orders`
- `GET /api/admin/summary` (admin)

## Extend the modules
The schema and folder structure reserve modules for seller onboarding, variants/SKUs, inventory, discounts, payment, shipping, returns/refunds, reviews, seller settlements, disputes and reporting. Add each route/service under `backend/src/modules/` and enforce role/ownership checks.
