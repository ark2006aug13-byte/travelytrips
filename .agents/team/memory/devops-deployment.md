# Memory Log: `devops-deployment` (DevOps, Vercel & Domain Specialist)

## Current Baseline
- **Repository:** `https://github.com/ark2006aug13-byte/travelytrips` (`main`)
- **Vercel Project:** `travelytrips` (`prj_gdtzYaOvXQSfq9rHNHj6A0ACDNP6`, team `team_DhKiqs5JMlaG9WvwTDeLhKcx`)
- **Domains:** `www.travelytrips.com` (CNAME `bc279c3964453d63.vercel-dns-017.com`) & `travelytrips.com` (A `216.198.79.1` -> 308 redirect to `www`), both `verified: true`, `misconfigured: false`.
- **Base URL Helper:** `src/lib/appUrl.ts` (`getAppBaseUrl()`) used across `layout.tsx`, `robots.ts`, `sitemap.ts`, and `packages/[slug]/page.tsx`.
- **Env Vars:** `NEXT_PUBLIC_APP_URL` and `NEXTAUTH_URL` set to `https://www.travelytrips.com` on Vercel production.

## Work Log
- **2026-12-23:** Added `travelytrips.com` & `www.travelytrips.com` to Vercel, deployed `dpl_B5KWokkN7EWbsuuLrPUD3CVeCZKH` (`READY`), verified `https://www.travelytrips.com/` (`200 OK`, canonical `https://www.travelytrips.com`).

- **2026-12-26:**
  - **Task / Change:** Implemented SEO metadata (`title`, `description`, `alternates.canonical`, `openGraph`) using `getAppBaseUrl()` and `Travelytrips` branding across 4 Server Component pages, and updated `sitemap.ts` to include `/destinations` and filter packages by `isActive: true`, `deletedAt: null`, `moderationStatus: "APPROVED"`, and `provider: { status: "VERIFIED" }`.
  - **Files Touched:** `src/app/sitemap.ts`, `src/app/(main)/destinations/page.tsx`, `src/app/(main)/stories/page.tsx`, `src/app/(main)/about/page.tsx`, `src/app/(main)/contact/page.tsx`
  - **Verification Run:** `npx tsc --noEmit` passed (exit code 0).
  - **Known Issues / Next Notes:** None.- 2026-12-31 11:48 | Local preview | next.config.ts devIndicators disabled to avoid obscuring mobile Home tab. Verified local restart and browser capture. No deployment.
- 2026-12-31 12:51 | User authorized publishing both responsive redesign passes to origin/main. Included src, next.config.ts and team notes. Cleaned trailing whitespace in destinations/guides.ts. TypeScript and lint passed. Remote base c5226d0. No separate deployment requested.
