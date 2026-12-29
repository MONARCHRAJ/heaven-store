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

## Current limitations

The frontend cart is currently browser-memory only and checkout is not connected to order creation. Authentication screens, customer order history, admin dashboard UI, image uploads, and payment gateway integration are not complete. The API supports customer registration/login, product listing and admin product management, and a basic test cash-on-delivery order endpoint. It does not accept online payments. Products and prices are demo content. Do not use this version for live customer transactions.

## Next development milestone

Connect signup/login, build checkout and customer order history, create admin dashboard screens, then test the complete workflow before deployment.
