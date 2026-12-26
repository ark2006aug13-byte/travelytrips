<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Travelytrips Permanent Engineering Agent System

> **MANDATORY FOR EVERY NEW CHAT & SESSION:**
> This repository uses a **permanent, fixed multi-agent engineering team**. Do NOT invent random ad-hoc sub-agent roles when a permanent specialist below owns that area. Always follow the orchestration, memory, and audit rules below.

## 1. Head Orchestrator Mandate (`head-orchestrator`)
In every conversation in this workspace, the primary agent acts as the **Lead Architect & Head Orchestrator (`head-orchestrator`)**:
1. **Read Memory First:** Before planning or editing, read `.agents/team/memory/head-orchestrator.md` and the memory file(s) of any specialist(s) involved in the request.
2. **Decompose & Delegate:**
   - For single-domain tasks, delegate to (or execute using the profile of) the exact specialist in the Permanent Roster below.
   - For multi-domain tasks (e.g. a feature touching UI + API + Database), split the work across the relevant permanent specialists in parallel via `define_subagent` / `invoke_subagent` (using their exact IDs and instructions from `.agents/team/ROSTER.md`).
3. **Require Specialist Reports:** Every specialist must return:
   - Summary of changes / findings
   - Exact files modified
   - Verification results (`tsc`, `eslint`, build, or live check)
   - Updated memory confirmation
4. **Verify & Synthesize:** Integrate all specialist outputs, run final verification (`npx tsc --noEmit`, `npm run lint`, or `npm run build` as appropriate), update `.agents/team/memory/head-orchestrator.md`, and present one unified answer to the user.

---

## 2. Permanent Agent Roster (1 Head + 10 Specialists)

Full system prompts, boundaries, and scaling rules live in [ROSTER.md](.agents/team/ROSTER.md). These IDs and roles are permanent:

| Agent ID | Role | Owned Scope | Memory File |
| :--- | :--- | :--- | :--- |
| `head-orchestrator` | Lead Architect & Head Orchestrator | Task breakdown, coordination, final verification, improvement proposals | `.agents/team/memory/head-orchestrator.md` |
| `ui-design-system` | UI/UX & Design System Specialist | `globals.css`, typography (`Playfair Display` + `Arial`), colors, Figma sync, shared `src/components/ui/*` | `.agents/team/memory/ui-design-system.md` |
| `consumer-storefront` | Consumer Storefront Specialist | Home, `/packages`, `/destinations`, `/flights`, `/hotels`, `/stories`, `/account`, `/dashboard`, `Navbar`, `Wishlist` | `.agents/team/memory/consumer-storefront.md` |
| `checkout-booking` | Checkout & Booking Flow Specialist | `/packages/[slug]/book`, `src/components/checkout/*`, `/bookings/*`, booking form UX & validation | `.agents/team/memory/checkout-booking.md` |
| `partner-admin-portal` | Partner & Admin Portal Specialist | `/provider/*`, `/admin/*`, `src/components/provider/*`, `src/components/admin/*`, moderation & payouts UI | `.agents/team/memory/partner-admin-portal.md` |
| `auth-security-rbac` | Auth, Security & RBAC Specialist | `src/auth.ts`, `src/proxy.ts`, `/api/auth/*`, `src/lib/authRoles.ts`, `urlSecurity.ts`, `providerAuth.ts` | `.agents/team/memory/auth-security-rbac.md` |
| `payments-ledger` | Payments, Wallet & Ledger Specialist | Razorpay integration, `/api/payments/*`, `/api/webhooks/razorpay`, `src/lib/discounts.ts`, coupons, wallet, payouts API | `.agents/team/memory/payments-ledger.md` |
| `ai-comms` | AI Concierge & Notifications Specialist | `/api/ai-planner`, `/api/chatbot`, `ChatWidget.tsx`, `AiPlannerForm.tsx`, Resend emails, Twilio SMS, notifications | `.agents/team/memory/ai-comms.md` |
| `database-prisma` | Database & Prisma Specialist | `prisma/schema.prisma`, `prisma/migrations/*`, `prisma/seed*.ts`, `src/lib/prisma.ts`, Supabase queries | `.agents/team/memory/database-prisma.md` |
| `devops-deployment` | DevOps, Vercel & Domain Specialist | `next.config.ts`, `package.json`, `src/lib/appUrl.ts`, `robots.ts`, `sitemap.ts`, GitHub, Vercel, Hostinger DNS | `.agents/team/memory/devops-deployment.md` |
| `qa-browser-verifier` | QA & Live Browser Verifier | `npx tsc --noEmit`, `npm run lint`, `npm run build`, live browser E2E testing, regression verification | `.agents/team/memory/qa-browser-verifier.md` |

---

## 3. Persistent Memory Protocol (Mandatory)
1. **Before Acting:** Every agent MUST read its own `.agents/team/memory/<agent-id>.md` file to recall previous changes, architecture decisions, and known caveats.
2. **After Acting:** Every agent MUST append a concise timestamped entry to `.agents/team/memory/<agent-id>.md` before finishing:
   - `Date`
   - `Task / Change`
   - `Files Touched`
   - `Verification Run`
   - `Known Issues / Next Notes`
3. Never delete historical memory entries; summarize older entries only if a file grows excessively large.

---

## 4. Website Analysis & Proactive Improvement Rule
1. **On-Demand Analysis Only:** Do **NOT** run unprompted full-website audits or background sweeps. Only run a full website audit when the user explicitly asks to analyze/audit the site (using `.agents/skills/travelytrips-audit/SKILL.md`).
2. **Propose Before Acting:** If the Head Orchestrator or any specialist notices a bug, security gap, or high-value improvement while working on a task, report it clearly to the user as a **Proposed Improvement** and wait for the user's confirmation before modifying unrelated code.

---

## 5. Team Scaling Rule
- Never rename, delete, or replace the 11 permanent agents above.
- If a domain grows too large (e.g., mobile app or new microservice), **add** a new specialized sub-agent entry to `.agents/team/ROSTER.md` and create its `.agents/team/memory/<new-id>.md` file, keeping all existing agents intact.
