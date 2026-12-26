# FarmDirect — full-stack marketplace MVP

A runnable local full-stack marketplace prototype with customer, farmer and delivery-partner accounts.

## Included

- Email/password registration and login with hashed passwords and JWT sessions
- Role-based access for customer, farmer and delivery partner
- Marketplace product catalogue, search and category filters
- Farmer product listing (new listings appear in the marketplace immediately; quality is not certified)
- Customer basket, checkout, stock validation and order creation
- Farmer order confirmation
- Delivery partner order acceptance and delivery status updates
- Image upload endpoint for a quality-check workflow
- SQLite database with seeded sample produce and demo farmer accounts
- Responsive React frontend

## Important prototype limitations

This is a local MVP, not a production deployment:
- Online payment is a demo selection only; no money is collected. Cash on delivery is recorded but not integrated with a courier/payment provider.
- The quality-check endpoint stores the uploaded image and reports that manual review is required. It does **not** claim to use a trained AI model or certify food safety.
- Farmer listings are visible immediately based on farmer-provided details; add an admin moderation and verified quality-approval workflow before public launch.
- Delivery matching is a simple first-accept flow, not live GPS dispatch.
- Add HTTPS, rate limiting, email verification, password reset, audit logs, backups, privacy/terms, image moderation and production secrets before launch.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

1. Extract the ZIP.
2. In the project folder, run:

   ```bash
   npm run install:all
   ```

3. Copy `.env.example` to `.env` and change `JWT_SECRET`.
4. Start frontend and backend:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:5173`.

The API runs at `http://localhost:4000`. Check `http://localhost:4000/api/health`.

## Demo accounts

All seeded accounts use password `demo123`.

| Role | Email |
|---|---|
| Farmer | farmer@farmdirect.demo |
| Farmer | meera@farmdirect.demo |

Create a customer or delivery-partner account through Register. You can also create additional farmer accounts.

## Data

SQLite database is created automatically at `farmdirect.sqlite` in the project root (or the `DB_PATH` configured in `.env`). Delete that file to reset the database and recreate seed data.

## API overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `POST /api/products` (farmer)
- `GET /api/orders` (authenticated, role-filtered)
- `POST /api/orders` (customer)
- `PATCH /api/orders/:id/status` (farmer/delivery partner)
- `POST /api/quality/check` (farmer, multipart field `image`)
- `GET /api/health`

## Suggested production architecture

Use a managed database (PostgreSQL/Supabase), private object storage for produce photos, a real payment gateway such as Razorpay with server-side webhook verification, a validated computer-vision service plus human review, and a maps/routing provider for delivery dispatch. Do not store card details in this application.
