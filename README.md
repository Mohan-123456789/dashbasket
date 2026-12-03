# DashBasket

DashBasket is a grocery and everyday essentials storefront built with Next.js, TypeScript, and SQL. It includes a product API, persistent basket, delivery details, and order history records. Local development uses SQLite; production can use hosted PostgreSQL by setting `DATABASE_URL`.

Product cards use locally bundled Unsplash photographs. Photo sources and credits are listed in [`public/images/CREDITS.md`](public/images/CREDITS.md).

## Run locally

Requirements: Node.js 22.5 or newer (Node 24 recommended) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The SQLite database is created and seeded automatically at `data/dashbasket.sqlite`. Set `DATABASE_PATH` to move it elsewhere. When `DATABASE_URL` is set, the app uses PostgreSQL and creates its tables and demo catalog automatically on first use.

## API

- `GET /api/products` — all products; accepts optional `?category=Vegetables&q=tomato`.
- `POST /api/orders` — create and persist an order. Body: `{ customer: { name, phone, address }, items: [{ productId, quantity }] }`.
Order records and line items are stored in the configured SQL database, with inventory decremented in the same database transaction. The checkout does not process payment, dispatch a courier, or send messages. For deployment, configure `DATABASE_URL` with a hosted PostgreSQL connection string and set `NEXT_PUBLIC_SITE_URL` to the public HTTPS site URL. The app also serves `/sitemap.xml` and `/robots.txt` for search crawlers.
