# API

Mutations are **server actions** (preferred — colocated, typed, no client fetch).
**Route Handlers** under `app/api` expose REST endpoints for reads and external use.
Every input is Zod-validated; auth is re-checked server-side.

## Route Handlers

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/products?category=&q=` | public | List products (filtered) |
| POST | `/api/products` | ADMIN | Create a product |
| GET | `/api/products/:id` | public | Single product |
| POST | `/api/admin/upload` | ADMIN | Cloudinary image upload (501 if unconfigured) |
| * | `/api/auth/*` | — | Auth.js (sign-in, callback, session, csrf) |

Errors return `{ "error": string }` with an appropriate status (400/403/404/501).

## Server actions (`src/server/actions`)

| Action | Auth | Purpose |
|--------|------|---------|
| `registerUser` | public | Create a USER account (bcrypt) |
| `placeOrder` | USER | Create an order from cart items; **re-prices from DB** |
| `submitReview` | USER | Upsert a review; recompute product rating aggregate |
| `getProductReviews` | public | List a product's reviews |
| `createProduct` / `deleteProduct` | ADMIN | Catalog management |

## Validation schemas (`src/server/validators`)
`auth` (login/register/forgot) · `product` (create) · `order` (place) · `review` (submit).

## Example
```bash
curl 'http://localhost:3000/api/products?category=electronics'
curl 'http://localhost:3000/api/products/1'
```
