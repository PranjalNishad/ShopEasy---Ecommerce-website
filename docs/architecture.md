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

## Frontend ⇄ Backend separation

```
src/
  app/            FRONTEND — routes, pages, layouts (RSC) + app/api HTTP layer
  components/     FRONTEND — UI (ui/ = shadcn, plus product/cart/checkout/admin/layout)
  hooks/          FRONTEND — client hooks (use-cart, use-debounce)
  store/          FRONTEND — Zustand stores
  providers/      FRONTEND — React context providers
  constants/      SHARED   — routes, categories, design tokens, config
  config/         SHARED   — site branding
  lib/            SHARED   — pure helpers (pricing, format, filter, slug, cn) — no I/O
  types/          SHARED   — domain + auth types

  server/         BACKEND  — all server-only code, never imported by client bundles
    db.ts             Prisma client singleton
    auth.ts           Auth.js full config (Node)
    auth.config.ts    Auth.js edge-safe config (middleware)
    session.ts        getCurrentUser / isAdmin helpers
    products.ts       product data access (Prisma)
    cloudinary.ts     image upload
    validators/       Zod schemas (auth, product, order, review)
    actions/          server actions (auth, product, order, review)

prisma/           BACKEND — schema, migrations, seed
```

`src/server/*` modules use `import "server-only"` (or are server actions / Route
Handlers), so they can never leak into a client bundle. The thin handlers in
`app/api/*` are the public HTTP surface and simply delegate to `src/server`.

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
