# craft-store-cms

E-commerce storefront and merchant panel starter built with Next.js, TypeScript, PostgreSQL, Prisma, Better Auth, and Tailwind CSS.

Live storefront built on this architecture: [cap-kursi.vercel.app](https://cap-kursi.vercel.app)

## What is included

- **Storefront (`/shop`)**: product listing with regional artisan grouping and variant prices.
- **Order tracking (`/track`)**: lookup screen for shipment status by order code.
- **Merchant panel (`/admin`, `/admin/products`, `/admin/orders`)**: overview cards, variant inventory table, and order fulfillment stages.
- **Relational schema (`prisma/schema.prisma`)**: models for categories, products, variants, orders, and order items.
- **Auth setup (`src/lib/auth.ts`)**: Better Auth configuration entry point ready for PostgreSQL.

## Getting started

```bash
cp .env.example .env
pnpm install
pnpm db:generate
pnpm dev
```

## Scripts

- `pnpm dev` — start local development server
- `pnpm typecheck` — run TypeScript checks
- `pnpm build` — generate Prisma client and build Next.js app
