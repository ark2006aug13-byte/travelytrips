# Memory Log: `payments-ledger` (Payments, Wallet & Ledger Specialist)

## Current Baseline
- **Payment Flow:** `POST /api/bookings` creates booking -> `POST /api/payments/create-order` creates Razorpay order -> `POST /api/payments/verify` verifies signature -> `/api/webhooks/razorpay` handles async events.
- **Error Handling:** `create-order/route.ts` surfaces Razorpay `401` credential errors cleanly as `502` without simulating fake payments.
- **Known Limitation:** Current `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` in `.env` & Vercel returned `401 Authentication failed` on `razorpay.orders.create`. Needs valid keys from Razorpay dashboard.

## Work Log
- **2026-12-11:** Verified checkout pricing reconciliation (₹999 Price-Lock vs. Pay In Full ₹1,500 discount) and Razorpay 401 handling.
