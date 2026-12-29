# HEAVEN — Online Store

Responsive fashion storefront for men and women, built with React, Vite, Express, and MongoDB.

## Run the frontend

1. Install Node.js LTS.
2. Clone this repository.
3. In the repository root run `npm install`.
4. Copy `.env.example` to `.env` (the default local API URL is already shown).
5. Run `npm run dev` and open the local URL printed by Vite.

## Run the backend

1. Open a second terminal and run `cd backend`.
2. Run `npm install`.
3. Copy `backend/.env.example` to `backend/.env`.
4. Set `MONGODB_URI` to your local MongoDB or MongoDB Atlas connection string and set a long random `JWT_SECRET`.
5. Run `npm run dev`.
6. The API starts on port 5000 by default and seeds a small sample catalogue when the products collection is empty.

For admin setup, set `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` of at least 12 characters in `backend/.env`, then run `node utils/createAdmin.js` from the backend folder.

## Current frontend features

- Responsive HEAVEN storefront
- Men, Women, and All collection filters
- Product search and price sorting
- Shopping bag with quantity controls
- Favorites
- Loads catalogue from the backend when the API is available, otherwise displays sample fallback products

## Current capabilities and launch requirements

The store supports customer registration/login, product catalogue and image uploads, search, category and price filters, price sorting, size selection, stock-aware cart controls, cash-on-delivery test checkout, customer order history, and an admin dashboard for products, inventory and order statuses. Cancelling an order through the admin dashboard restores its item quantities to inventory.

This is still a project/demo deployment, not a production-ready retail service. Online payments are not configured; COD orders are test orders. Courier booking, shipping labels, live tracking, returns/refunds, email/SMS notifications, automated tests and production monitoring are not integrated. Product prices and sample catalogue entries must be reviewed before launch. Do not accept real customer payments until a payment provider is configured and server-side payment verification is tested.

## Before public deployment

1. Create a production MongoDB Atlas database and restrict network access.
2. Set a long, random `JWT_SECRET`; replace the demo admin email/password with private credentials of at least 12 characters.
3. Deploy the backend with `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` environment variables. Never commit `.env` files.
4. Deploy the frontend with `VITE_API_URL` set to the deployed backend API URL (for example, `https://your-api.example.com/api`).
5. Configure HTTPS, verify CORS origins, create the admin account using `node utils/createAdmin.js`, and test customer registration, login, image uploads, stock deduction, order cancellation/restocking, and all admin actions.
6. Add a payment provider (such as Razorpay) only after obtaining merchant credentials; verify payment signatures on the backend. Add a courier provider only after obtaining its account/API credentials.

## Local commands

Frontend: `npm install` then `npm run dev` from the repository root.
Backend: `cd backend`, `npm install`, copy `.env.example` to `.env`, configure values, then `npm start`.
