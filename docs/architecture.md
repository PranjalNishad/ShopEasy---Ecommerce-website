# Architecture

ShopEasy is a full-stack e-commerce app built on **Next.js 15 (App Router)**. It is a
single deployable unit, but the code is split along a clear **frontend / backend**
boundary so each side is easy to find and reason about.

## Tech stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, React Server Components) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + shadcn/ui (Radix) |
| Client state | Zustand (cart, persisted) |
| Server state | TanStack Query |
| Auth | Auth.js v5 (Credentials, JWT sessions, RBAC) |
| Database | PostgreSQL + Prisma ORM |
| Validation | Zod (every server boundary) |
| Media | Cloudinary (optional, env-gated) |
| Runtime / PM | Bun |

## Frontend ⇄ Backend separation (bun-workspace monorepo)

Two top-level packages, one deployable Next.js app. `frontend` depends on `backend`
(`@shopeasy/backend`, `workspace:*`); Next compiles it via `transpilePackages`.

```
backend/                    @shopeasy/backend — framework-agnostic data + domain
  prisma/                   schema, migrations, seed, products.json
  src/
    db.ts                   Prisma client singleton
    products.ts             product data access (Prisma)
    cloudinary.ts           image upload
    categories.ts           category taxonomy (query matchers)
    filter.ts  pricing.ts  slug.ts   domain helpers
    types.ts                domain types (Product, CartItem, AppRole, …)
    validators/             Zod schemas (auth, product, order, review)
  package.json (subpath exports: @shopeasy/backend/db, /products, /validators/*, …)

frontend/                   shopeasy-web — the Next.js app
  next.config.ts  tsconfig.json  .eslintrc.json  components.json  public/
  src/
    app/                    routes, layouts (RSC) + app/api HTTP layer
    components/ hooks/ store/ providers/   UI + client state
    server/                 Next-COUPLED server code:
      auth.ts auth.config.ts session.ts   Auth.js (full + edge) + helpers
      actions/              server actions (auth, product, order, review)
    lib/                    presentation helpers (format, cn=utils)
    constants/ config/ types/   routes, design tokens, branding, next-auth augmentation
    middleware.ts

(root) package.json (workspaces) · docker-compose.yml · docs/ · .env
```

**Why this split:** Auth.js, server actions (`"use server"`), and Route Handlers are
Next-coupled, so they stay in `frontend/src/server`. Everything framework-agnostic —
Prisma, data access, domain types, validation, media — lives in `backend`. The thin
handlers in `frontend/app/api/*` are the public HTTP surface and delegate to `backend`.
`backend` never imports from `frontend` (no circular dependency).

## Request flow

```mermaid
flowchart LR
  Browser -->|RSC navigation| AppRouter[App Router pages]
  AppRouter -->|read| Server[src/server/*]
  Browser -->|server action| Actions[src/server/actions/*]
  Browser -->|fetch /api| Routes[app/api/* handlers]
  Routes --> Server
  Actions --> Server
  Server --> Prisma[(Prisma)]
  Prisma --> Postgres[(PostgreSQL)]
  Middleware[middleware.ts] -.guards /account /admin.-> AppRouter
  Server --> Cloudinary[(Cloudinary)]
```

## Rendering strategy
- **RSC by default.** Pages fetch data on the server (`src/server/products.ts`).
- Client components are islands: cart, search, auth forms, review form, admin actions.
- The cart lives entirely client-side (Zustand + localStorage); orders are persisted
  server-side via the `placeOrder` action, which re-prices from the DB (never trusts
  the client).
- Product detail pages are statically generated (`generateStaticParams`) and revalidated
  on review submission.

## Security
- Auth.js JWT sessions carry `id` + `role`. `middleware.ts` gates `/account` (auth) and
  `/admin` (ADMIN). Server actions re-check `getCurrentUser` / `isAdmin` — defense in
  depth, never relying on the client.
- All external input is Zod-validated in `src/server/validators`.
- Passwords are bcrypt-hashed.
