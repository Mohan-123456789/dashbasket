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
Order records and line items are stored in the configured SQL database, with inventory decremented in the same database transaction. Checkout currently uses cash on delivery. Store staff can review orders and move them from received to confirmed, packing, out for delivery, and delivered in the private `/admin` order desk. Set `ADMIN_API_KEY` to a long random secret before using the order desk; cancelling an order restores the items to stock.

The demo does not connect to a payment gateway, courier dispatch service, SMS, or live location tracking. Those require provider accounts and credentials. For deployment, configure `DATABASE_URL` with a hosted PostgreSQL connection string, set `ADMIN_API_KEY`, and set `NEXT_PUBLIC_SITE_URL` to the public HTTPS site URL. The app also serves `/sitemap.xml` and `/robots.txt` for search crawlers.
