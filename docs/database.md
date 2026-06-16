# Database

PostgreSQL via Prisma. Schema: [`prisma/schema.prisma`](../prisma/schema.prisma).

## Entity relationships

```mermaid
erDiagram
  User ||--o{ Account : has
  User ||--o{ Session : has
  User ||--o| Cart : has
  User ||--o{ Order : places
  User ||--o{ Review : writes
  Category ||--o{ Product : groups
  Product ||--o{ CartItem : in
  Product ||--o{ OrderItem : in
  Product ||--o{ Review : has
  Cart ||--o{ CartItem : contains
  Order ||--o{ OrderItem : contains
```

## Models

| Model | Key fields | Notes |
|-------|-----------|-------|
| **User** | email (unique), password?, role (USER/ADMIN), emailVerified? | bcrypt password; role drives RBAC |
| **Account / Session / VerificationToken** | Auth.js standard | for future OAuth + verification |
| **PasswordResetToken** | email, token (unique), expires | password-reset flow (email-gated) |
| **Category** | name (unique), slug (unique) | seeded from product data |
| **Product** | id (int), title, slug, price (Decimal), stock, image, rating, ratingCount, categoryId | numeric id matches `/products/[id]` |
| **Cart / CartItem** | userId (unique) / (cartId, productId) unique | server-side cart (client cart is Zustand) |
| **Order / OrderItem** | total (Decimal), status enum / price snapshot | price captured at purchase time |
| **Review** | (userId, productId) unique, rating 1–5, comment? | aggregates back to Product.rating |

`OrderStatus`: `PENDING · PAID · SHIPPED · DELIVERED · CANCELLED`.

## Workflow
```bash
bun run db:migrate     # create/apply a migration (dev)
bun run db:seed        # seed categories, products, admin + demo users
bun run db:reset       # drop, re-migrate, re-seed
bun run db:studio      # Prisma Studio GUI
```

Seed data: 4 categories, 20 products (from `src/data/products.json`), and two users —
`admin@shopeasy.com / admin1234` (ADMIN) and `user@shopeasy.com / user1234` (USER).
