# Memory Log: `database-prisma` (Database & Prisma Specialist)

## Current Baseline
- **Database:** PostgreSQL on Supabase (`DATABASE_URL` pooler + `DIRECT_URL` direct).
- **ORM:** Prisma `5.22.0` (`prisma/schema.prisma`, `prisma/migrations/*`).
- **Build Integration:** `package.json` runs `prisma generate` in both `postinstall` and `build`.
- **Live Status:** Production Vercel `/api/packages` successfully queries 20 packages from Supabase (`200 OK`). Note: local `tests/discounts.test.ts` requires direct network reachability to Supabase port `5432`.

## Work Log
- **2026-12-23:** Verified live production database connectivity via Vercel `/api/packages`.
