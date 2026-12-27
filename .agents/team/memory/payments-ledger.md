# Memory Log: `payments-ledger` (Payments, Wallet & Ledger Specialist)

## Current Baseline
- **Payment Flow:** `POST /api/bookings` creates booking -> `POST /api/payments/create-order` creates Razorpay order -> `POST /api/payments/verify` verifies signature -> `/api/webhooks/razorpay` handles async events.
- **Error Handling:** `create-order/route.ts` surfaces Razorpay `401` credential errors cleanly as `502` without simulating fake payments.
- **Known Limitation:** Current `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` in `.env` & Vercel returned `401 Authentication failed` on `razorpay.orders.create`. Needs valid keys from Razorpay dashboard.

## Work Log
- **2026-12-11:** Verified checkout pricing reconciliation (₹999 Price-Lock vs. Pay In Full ₹1,500 discount) and Razorpay 401 handling.

- **2026-12-27:** Implemented Razorpay & ledger reliability upgrades:
  - `src/app/api/payments/create-order/route.ts`: Always returns `process.env.RAZORPAY_KEY_ID` as `keyId`; reuses existing matching `PENDING` `Payment.gatewayOrderId` (within ₹1 and matching stage) with `reused: true` before calling `razorpay.orders.create` instead of marking in-flight orders `FAILED`.
  - `src/app/api/webhooks/razorpay/route.ts`: Validates `paymentEntity.amount / 100` against `paymentRecord.amount` (within ₹1) in both BALANCE and INITIAL capture paths; strips `_bal` suffix from `orderEntity.receipt` in fallback lookup; creates traveler + provider `appNotification` rows on initial capture; passes `adjustedCommission` to `ensureProviderPayoutsForBooking`.
  - `src/lib/autoCompleteBookings.ts`: Updated `ensureProviderPayoutsForBooking` to accept `override?: { commissionAmount?: number; netPayoutAmount?: number }` and fall back to active `CommissionAdjustment.adjustedCommission` before defaulting to 10%.
  - `src/app/api/payments/verify/route.ts`: Passes `adjustedCommission` to `ensureProviderPayoutsForBooking` on initial capture and triggers `sendBookingNotification` on `BALANCE` capture.
  - **Verification:** `npx tsc --noEmit` passed (exit code 0).
