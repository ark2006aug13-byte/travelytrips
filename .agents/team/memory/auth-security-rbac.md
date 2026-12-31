# Memory Log: `auth-security-rbac` (Auth, Security & RBAC Specialist)

## Current Baseline
- **Auth Config (`src/auth.ts`):** NextAuth v5 with `trustHost: true` (supports Vercel previews + `www.travelytrips.com`), Google OAuth + Credentials provider, JWT sessions.
- **Middleware (`src/proxy.ts`):** Protects `/api/admin/*`, `/api/provider/*`, and `/account`, `/profile`, `/dashboard`, `/provider`, `/admin`, `/bookings` UI routes with sanitized callback URLs.
- **Pending User Action:** Add `https://www.travelytrips.com/api/auth/callback/google` in Google Cloud Console for live Google login.

## Work Log
- **2026-12-12:** Added `trustHost: true` to `src/auth.ts` for Vercel & custom domain compatibility.
- **2026-12-26:** Hardened auth & RBAC flows:
  - **Task / Change:** Added per-IP/email rate limiting in `CredentialsProvider.authorize`, made `callbacks.signIn` and `callbacks.jwt` fail-closed on DB errors, switched GoogleProvider to `prompt: "select_account"`, removed hardcoded `"travely-otp-secret"` fallback in `hashOtpHmac` (throwing in production if `AUTH_SECRET`/`NEXTAUTH_SECRET` missing, process-scoped random fallback in dev), added `OAuthAccountNotLinked` error handling on `/login`, preserved/honored sanitized `callbackUrl` across `/login`, `/signup`, and `/phone-login` (with role-based defaults `/admin/overview`, `/provider/dashboard`, `/account`), and passed `callbackUrl=/become-provider` for `PROVIDER` signups via Google or Phone.
  - **Files Touched:** `src/auth.ts`, `src/lib/providerAuth.ts`, `src/app/(auth)/login/page.tsx`, `src/app/(auth)/signup/page.tsx`, `src/app/(auth)/phone-login/page.tsx`.
  - **Verification Run:** `npx tsc --noEmit` and `npx eslint` on all 5 modified files passed with exit code 0.
  - **Known Issues / Next Notes:** None.
- 2026-12-31 11:54 | Responsive auth layout and form accessibility. Files touched src/app/(auth)/layout.tsx and {login,signup,phone-login,forgot-password,reset-password}/page.tsx. Scoped ESLint and git diff --check passed. Browser QA by head. Auth and role behavior untouched.
