# Local Setup

## Prerequisites
- [Bun](https://bun.sh) 1.3+
- Docker (for local PostgreSQL)

## Steps

```bash
# 1. Install dependencies (runs `prisma generate` via postinstall)
bun install

# 2. Environment
cp .env.example .env
#    then set AUTH_SECRET:  openssl rand -base64 32   (or any 32-byte base64 string)

# 3. Start PostgreSQL
docker compose up -d

# 4. Create schema + seed data
bun run db:migrate      # applies migrations
bun run db:seed         # 4 categories, 20 products, admin + demo users

# 5. Run the app
bun dev                 # http://localhost:3000
```

## Demo accounts
| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@shopeasy.com` | `admin1234` |
| User | `user@shopeasy.com` | `user1234` |

## Scripts
| Script | Purpose |
|--------|---------|
| `bun dev` | Dev server |
| `bun run build` | Production build (`prisma generate` + `next build`) |
| `bun start` | Serve the production build |
| `bun run typecheck` | `tsc --noEmit` |
| `bun run lint` | ESLint (`src`) |
| `bun run db:migrate` / `db:seed` / `db:reset` / `db:studio` | Database |

## Optional: Cloudinary
Image uploads in the admin product form are disabled until `CLOUDINARY_CLOUD_NAME`,
`CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` are set in `.env`. Without them, paste
an image URL/path instead — everything else works.

## Optional: email flows
Password-reset / verification UIs ship disabled. Set `AUTH_EMAIL_ENABLED=true` (and
`NEXT_PUBLIC_AUTH_EMAIL_ENABLED=true`) once an email provider is wired in.
