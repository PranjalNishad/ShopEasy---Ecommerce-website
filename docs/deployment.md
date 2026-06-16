# Deployment

Recommended: **Vercel** (app) + **managed PostgreSQL** (Neon / Supabase / RDS) +
**Cloudinary** (media).

## 1. Database
Provision a Postgres instance and copy its connection string. Apply migrations against it:

```bash
DATABASE_URL="postgresql://…" bunx prisma migrate deploy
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

## 3. Build
`bun run build` runs `prisma generate` then `next build`. On Vercel, set the install
command to `bun install` and the build command to `bun run build`. Run
`prisma migrate deploy` as part of the release (build step or CI) so the schema is in
sync before traffic.

## 4. Images
`next.config.ts` allows `images.unsplash.com` and `res.cloudinary.com` for `next/image`.
Add any additional hosts there.

## CI suggestion
On every PR: `bun install`, `bun run typecheck`, `bun run lint`, `bun run build`.

## Notes
- The app is a single Next.js deployment (frontend + API). No separate backend service.
- `docker-compose.yml` is for **local** Postgres only; production uses the managed DB.
