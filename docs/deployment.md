# Deployment

Recommended: **Vercel** (app) + **managed PostgreSQL** (Neon / Supabase / RDS) +
**Cloudinary** (media).

## 1. Database
Provision a Postgres instance (Neon free tier works) and copy its connection string.
Apply migrations against it from your machine:

```bash
DATABASE_URL="postgresql://…" bunx prisma migrate deploy --schema backend/prisma/schema.prisma
DATABASE_URL="postgresql://…" bun run db:seed   # optional: seed catalog
```

## 2. Environment variables (set in the host dashboard)
| Variable | Notes |
|----------|-------|
| `DATABASE_URL` | Managed Postgres connection string |
| `AUTH_SECRET` | `openssl rand -base64 32` |
| `AUTH_TRUST_HOST` | `true` |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (used for metadata, sitemap, JSON-LD) |
| `AUTH_EMAIL_ENABLED` / `NEXT_PUBLIC_AUTH_EMAIL_ENABLED` | `false` until email is configured |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | optional |

## 3. Vercel (monorepo)
This is a bun-workspace monorepo (`frontend/` + `backend/`), so the Next app is in
`frontend/`. In the Vercel project settings, set **one** thing:

- **Root Directory → `frontend`**

`frontend/vercel.json` (committed) handles the rest:
```json
{
  "framework": "nextjs",
  "installCommand": "cd .. && bun install",
  "buildCommand": "cd .. && bun run db:generate && cd frontend && bun run build"
}
```
`installCommand` installs the whole workspace from the repo root; `buildCommand`
generates the Prisma client (schema lives in `backend/prisma`) then runs `next build`.
`prisma generate` needs no DB connection, so the build never touches Postgres — keep
schema changes in sync by running `prisma migrate deploy` (step 1) on each release / in CI.

## 4. Images
`next.config.ts` allows `images.unsplash.com` and `res.cloudinary.com` for `next/image`.
Add any additional hosts there.

## CI suggestion
On every PR: `bun install`, `bun run typecheck`, `bun run lint`, `bun run build`.

## Notes
- The app is a single Next.js deployment (frontend + API). No separate backend service.
- `docker-compose.yml` is for **local** Postgres only; production uses the managed DB.
