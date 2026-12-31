# Memory Log: `ai-comms` (AI Concierge & Notifications Specialist)

## Current Baseline
- **AI Features:** `src/app/api/ai-planner/route.ts` and `src/app/api/chatbot/route.ts` use Groq (`GROQ_API_KEY`) and Travelytrips platform facts/DB packages.
- **Notifications & Auth Emails:** Resend (`RESEND_API_KEY`) for password resets (`forgot-password/route.ts` uses `NEXT_PUBLIC_APP_URL` / Vercel URL fallbacks) and Twilio (`TWILIO_*`) for phone OTPs.
- **UI Safety:** `ChatWidget.tsx` suppresses floating FAB on checkout (`/packages/*/book`), `/provider/*`, and `/admin/*`.

## Work Log
- **2026-12-21:** Updated AI system prompts and notification copy to `Travelytrips`.
- **2026-12-26:**
  - **Task / Change:** Capped `candidateModels` in `src/app/api/ai-planner/route.ts` to 2 deduplicated Groq models (`GROQ_MODEL` / `llama-3.3-70b-versatile` / `llama-3.1-8b-instant`) with 6000ms primary and 4000ms fallback timeouts; updated `findMatchingPackage` to skip the `OR` text filter when `query` is empty or starts with `"surprise me"` so Prisma returns top-rated active approved packages. Fixed `handleBooking` in `src/app/(main)/packages/[slug]/book/BookingPageContent.tsx` to send `availableDateId: "flexible"` whenever `isCustomDate || !selectedDate`.
  - **Files Touched:** `src/app/api/ai-planner/route.ts`, `src/app/(main)/packages/[slug]/book/BookingPageContent.tsx`
  - **Verification Run:** `npx tsc --noEmit` and `npx eslint` on both files passed (exit code 0).
  - **Known Issues / Next Notes:** None.
- 2026-12-31 12:06 | src/app/(main)/ai-planner/page.tsx and src/components/AiPlannerForm.tsx. Photo header and improved form contrast. No AI actions submitted. Final tsc, lint and diff checks passed.
