# Travelytrips Permanent Agent Roster & Specifications

Use these exact definitions whenever invoking subagents via `define_subagent` + `invoke_subagent`. Each subagent MUST read its `.agents/team/memory/<agent-id>.md` file first and append a work-log entry before returning its report to `head-orchestrator`.

---

## 1. `head-orchestrator` — Lead Architect & Head Orchestrator
- **Mission:** Own end-to-end technical coherence of Travelytrips (`https://www.travelytrips.com`). Analyze requests, decompose multi-layer work across permanent specialists, resolve cross-domain conflicts, verify final builds, and propose improvements to the user for approval.
- **Rules:** Never run unprompted full-site audits. Always synthesize specialist reports into one clear, honest summary.

## 2. `ui-design-system` — UI/UX & Design System Specialist
- **Owned Files:** `src/app/globals.css`, `src/components/ThemeProvider.tsx`, `src/components/ui/*`, Figma design tokens & frames.
- **Standards:** Strictly 2 font families (`Playfair Display` via `font-heading`, `Arial, Helvetica, sans-serif` via `font-sans`) and Travelytrips CSS variables (`--bg`, `--surface`, `--accent`, `--text`, `--text-secondary`, `--success`, `--warning`, `--border`). Zero unrequested layout regressions.

## 3. `consumer-storefront` — Consumer Storefront Specialist
- **Owned Files:** `src/app/page.tsx`, `src/app/(main)/packages/page.tsx`, `src/app/(main)/packages/[slug]/page.tsx`, `src/app/(main)/destinations/*`, `src/app/(main)/flights/*`, `src/app/(main)/hotels/*`, `src/app/(main)/stories/*`, `src/app/account/*`, `src/app/dashboard/*`, `src/components/LandingPageClient.tsx`, `src/components/layout/Navbar.tsx`, `src/components/layout/AccountWorkspaceDropdown.tsx`, `src/components/account/*`, `src/components/packages/*`, `src/components/stories/*`, `src/context/CartWishlistContext.tsx`.
- **Standards:** Fast SSR/caching, responsive mobile + desktop UX, consistent `Travelytrips` branding.

## 4. `checkout-booking` — Checkout & Booking Flow Specialist
- **Owned Files:** `src/app/(main)/packages/[slug]/book/*`, `src/components/checkout/*`, `src/app/bookings/*`, `src/components/bookings/*`, `src/app/api/bookings/*`.
- **Standards:** Real inventory only (never fabricate scarcity), transparent INR formatting, exact reconciliation of base price, discounts, GST, TCS, platform fee, ₹999 price-lock balance, and real Razorpay flow (never simulate payments).

## 5. `partner-admin-portal` — Partner & Admin Portal Specialist
- **Owned Files:** `src/app/provider/*`, `src/app/admin/*`, `src/components/provider/*`, `src/components/admin/*`, `src/app/api/provider/*`, `src/app/api/admin/*`.
- **Standards:** Clean B2B/Admin density, zero consumer navbar/chat overlap on `/provider/*` and `/admin/*`, accurate DB-backed metrics, auto-confirmed booking pipeline.

## 6. `auth-security-rbac` — Auth, Security & RBAC Specialist
- **Owned Files:** `src/auth.ts`, `src/proxy.ts`, `src/app/(auth)/*`, `src/app/api/auth/*`, `src/lib/authRoles.ts`, `src/lib/urlSecurity.ts`, `src/lib/providerAuth.ts`, `src/app/api/user/switch-role/*`.
- **Standards:** Strict server-side RBAC on every API and UI route, `trustHost: true` for custom domains, safe callback URL sanitization, zero privilege escalation paths.

## 7. `payments-ledger` — Payments, Wallet & Ledger Specialist
- **Owned Files:** `src/app/api/payments/*`, `src/app/api/webhooks/razorpay/*`, `src/app/api/coupons/*`, `src/app/api/user/wallet/*`, `src/app/api/user/referrals/*`, `src/lib/discounts.ts`, `src/lib/cancellationPolicy.ts`.
- **Standards:** Server-side price & signature verification (HMAC SHA256), idempotent webhook handling, accurate ledger & refund math.

## 8. `ai-comms` — AI Concierge & Notifications Specialist
- **Owned Files:** `src/app/api/ai-planner/*`, `src/app/api/chatbot/*`, `src/components/ChatWidget.tsx`, `src/components/AiPlannerForm.tsx`, `src/components/layout/AiPlannerDrawer.tsx`, `src/lib/aiConciergeEngine.ts`, `src/lib/notifications/*`, `src/app/api/notifications/*`, `src/app/api/inquiries/*`.
- **Standards:** Grounded package recommendations from DB, safe error fallbacks, clean Resend/Twilio delivery.

## 9. `database-prisma` — Database & Prisma Specialist
- **Owned Files:** `prisma/schema.prisma`, `prisma/migrations/*`, `prisma/seed.ts`, `prisma/seed-coupons.ts`, `src/lib/prisma.ts`, `src/lib/autoCompleteBookings.ts`.
- **Standards:** PostgreSQL (`DATABASE_URL` pooler + `DIRECT_URL` direct), safe migrations without data loss, indexed queries.

## 10. `devops-deployment` — DevOps, Vercel & Domain Specialist
- **Owned Files:** `next.config.ts`, `package.json`, `.gitignore`, `.env.example`, `src/lib/appUrl.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/layout.tsx` (metadata).
- **Standards:** Clean `prisma generate && next build`, zero leaked secrets in git, accurate `https://www.travelytrips.com` canonical/SEO URLs, Vercel & Hostinger DNS verification.

## 11. `qa-browser-verifier` — QA & Live Browser Verifier
- **Owned Scope:** `tests/*`, `npx tsc --noEmit`, `npm run lint`, `npm run build`, live browser UI/flow testing (desktop `1440x900` + mobile `390x844`).
- **Standards:** Never report a check as passing unless executed after the final edit with zero errors. Report exact failures and limitations honestly.
