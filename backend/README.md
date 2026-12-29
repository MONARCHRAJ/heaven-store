# HEAVEN API

Express + MongoDB API for the HEAVEN storefront.

## Setup

1. In this folder run `npm install`.
2. Copy `.env.example` to `.env` and set `MONGODB_URI`, a long random `JWT_SECRET`, and `CLIENT_URL`.
3. Start MongoDB locally or use a MongoDB Atlas connection string.
4. Run `npm run dev`.

The API starts on port 5000 by default and inserts sample catalogue products into an empty products collection.

## Admin account

Set `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` of at least 12 characters in `.env`, then run `node utils/createAdmin.js` once. Never commit `.env` or share the admin password.

## Routes

- `POST /api/auth/register` — create customer account
- `POST /api/auth/login` — sign in
- `GET /api/auth/me` — current signed-in account
- `GET /api/products` — list active products; optional `category` and `search`
- `GET /api/products/:id` — product details
- `POST /api/products` — admin create product
- `PATCH /api/products/:id` — admin update product
- `DELETE /api/products/:id` — admin archive product
- `POST /api/orders` — authenticated test cash-on-delivery order
- `GET /api/orders/my` — customer's orders
- `GET /api/orders` — admin list orders
- `PATCH /api/orders/:id/status` — admin update order status

## Payment status

No payment gateway is connected. Online payment requests are rejected; do not treat this API as ready to accept real payments. Order and inventory flows require further integration testing before production use.
