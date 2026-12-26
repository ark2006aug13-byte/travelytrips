---
name: travelytrips-audit
description: On-demand full-website health, security, UX, database, and deployment audit orchestrated by head-orchestrator across the permanent Travelytrips specialist team. ONLY run when the user explicitly requests a website analysis or audit.
---

# Travelytrips On-Demand Full Website Audit

## Trigger Rule
Run this workflow **ONLY** when the user explicitly asks to analyze, inspect, or audit the website. Never trigger automatically.

## Audit Workflow
1. **Read Baseline Memory:** Read `.agents/team/memory/head-orchestrator.md` to review known issues and recent changes.
2. **Parallel Read-Only Specialist Fan-Out:** Invoke the relevant permanent specialists in read-only mode:
   - `auth-security-rbac`: Check `src/auth.ts`, `src/proxy.ts`, `/api/*` auth/RBAC guards, and open redirect / privilege checks.
   - `database-prisma`: Check `prisma/schema.prisma`, query patterns, and data consistency.
   - `payments-ledger`: Check Razorpay order/verify/webhook flow, coupon validation, and ledger math.
   - `checkout-booking` & `consumer-storefront`: Check storefront, package detail, and checkout UX/errors.
   - `partner-admin-portal`: Check `/provider/*` and `/admin/*` data sync and controls.
   - `devops-deployment` & `qa-browser-verifier`: Check `tsc`, `eslint`, `next build`, Vercel deployment status, and live URL health.
3. **Update Memory:** Append audit findings to `.agents/team/memory/head-orchestrator.md` and each participating specialist's memory file.
4. **Report & Propose:** Present a clear summary of:
   - What is working well
   - Bugs, security gaps, or performance issues found
   - **Recommended Improvements** (wait for user approval before editing code).
