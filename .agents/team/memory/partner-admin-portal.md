# Memory Log: `partner-admin-portal` (Partner & Admin Portal Specialist)

## Current Baseline
- **Provider Portal (`/provider/dashboard`, `/provider/packages/new`, etc.):** Dedicated `PartnerTopBar` + `ProviderSidebar`, consumer navbar & chat widget hidden on `/provider/*` and `/admin/*`, auto-confirmed booking pipeline with Passenger Manifest drawer & WhatsApp triggers.
- **Admin Portal (`/admin/overview`, `/admin/payouts`, `/admin/quality`):** High-density command center with KPI strip, moderation workspace, package inspector drawer, and real DB-backed queries.

## Work Log
- **2026-12-21:** Updated partner/admin branding to `Travelytrips` and referral/promo URL fallback to `travelytrips.com`.
- **2026-12-26:** Implemented non-payment Provider & Admin Portal improvements:
  - **Files Touched:** `src/app/provider/dashboard/page.tsx`, `src/app/provider/packages/page.tsx`, `src/app/provider/bookings/page.tsx`, `src/app/admin/layout.tsx`, `src/app/admin/overview/page.tsx`.
  - **Changes:** Added `searchParams` (`q`) filtering across provider dashboard, packages, and bookings; added `idNumber` to `manifestTravelers` in `provider/dashboard/page.tsx`; added aggregate sidebar counts (`pendingPackages`, `totalPackages`, `pendingProviders`, `totalUsers`, `pendingStories`, `totalBookings`) in `admin/layout.tsx` passed to `<AdminSidebar counts={...} />`; enriched `formattedPackages` (`images`, `durationDays`, `inclusions`, `exclusions`, `moderationStatus`, `moderationNotes`, `providerId`) and `formattedUsers` (`providerId`) in `admin/overview/page.tsx`, plus `searchParams` (`tab`, `range`) handling with date-range filtering on bookings.
  - **Verification:** `npx tsc --noEmit` passed (exit code 0).
  - **Notes:** No payment, Razorpay, or payout ledger calculation logic was modified.
