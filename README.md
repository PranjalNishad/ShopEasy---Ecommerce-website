# 🛍️ ShopEasy — Full-Stack E-commerce

A production-grade e-commerce application built with **Next.js 15** (App Router, RSC),
**TypeScript**, **Tailwind v4 + shadcn/ui**, **Prisma + PostgreSQL**, **Auth.js**, and
**Zustand + TanStack Query**.

## Features
- 🛒 Storefront — home, product listing (category + search filters), product detail
  (SSG + JSON-LD), cart (persisted), checkout
- 🔐 Auth — email/password (bcrypt), JWT sessions, role-based access (USER / ADMIN)
- 📦 Orders — server-priced order placement, order history
- ⭐ Reviews — per-user reviews with live rating aggregation
- 🛠️ Admin — dashboard, product create/delete, optional Cloudinary image upload
- ⚡ RSC, route-level code splitting, `next/image` + `next/font`, skeleton loaders
- 🔎 SEO — Metadata API, OpenGraph, sitemap, robots, structured data
- ♿ Accessible — semantic HTML, keyboard nav, focus rings, skip link

## Quick start
```bash
bun install
cp .env.example .env          # set AUTH_SECRET
docker compose up -d          # local PostgreSQL
bun run db:migrate && bun run db:seed
bun dev                       # http://localhost:3000
```
Demo: `admin@shopeasy.com / admin1234` · `user@shopeasy.com / user1234`

## Documentation
- [Setup](docs/setup.md) · [Architecture](docs/architecture.md) ·
  [Database](docs/database.md) · [API](docs/api.md) · [Deployment](docs/deployment.md)

## Project layout (bun-workspace monorepo)
- **`frontend/`** — the Next.js app (`src/app`, `components`, `hooks`, `store`,
  `providers`, and `src/server` for Next-coupled Auth.js + server actions).
- **`backend/`** — `@shopeasy/backend`: Prisma + data access + domain types +
  validators + Cloudinary, plus `prisma/` (schema, migrations, seed).

`frontend` depends on `backend` (`workspace:*`); it's still one Next.js deployment.
See [architecture](docs/architecture.md) for the full split and rationale.

## Scripts
`bun dev` · `bun run build` · `bun start` · `bun run typecheck` · `bun run lint` ·
`bun run db:migrate | db:seed | db:reset | db:studio`

## License
MIT — see [LICENSE](LICENSE).
