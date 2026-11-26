# Implementation status — 12 November 2026

## Implemented in this increment
- Rebranded project metadata and specification to DIGITAL AI SUPPLIER.
- OTP challenge and server session persistence models.
- OTP request and verification endpoints with hashed codes, expiry, attempt cap and basic resend throttling.
- OTP delivery fails closed unless a provider endpoint and secret are configured.
- Signed HTTP-only session cookie and server-side session lookup.
- Tenant helper derives tenant scope from the authenticated session.
- Seller self-registration endpoint: verifies OTP, creates a tenant, seller account and FREE/TRIAL subscription in one database transaction; public registration cannot assign OWNER_ADMIN.
- Seller login, registration and logout screens/endpoints.
- Seller dashboard with tenant-scoped product listing and product creation API.
- Tenant-scoped language preference endpoint and browser preference.

## Not yet implemented / not yet verified
- Owner bootstrap, owner MFA, protected owner console, recovery and logout-all-devices UI.
- Provider-specific SMS/email adapter and real delivery tests.
- Tenant-isolation integration tests, CSRF/rate-limit hardening and full security test suite.
- Marketplace live API integrations, payments/webhooks, AI providers, supplier settlements and production deployment.
- No production database or third-party credentials have been connected.
- Build/typecheck/database migration must be run in an environment with dependencies and a configured PostgreSQL database.

## Important
The presence of a module in the product specification or dashboard does not mean it is operational. External integrations require official access, credentials, user approval and testing. Never expose public self-registration for the OWNER_ADMIN role.

## V6 update — Owner Admin dashboard

- Added `/owner` read-only platform overview for the single configured owner.
- Added server-side authorization requiring a valid active session, `OWNER_ADMIN` role, and exact `OWNER_ADMIN_EMAIL` match.
- Added protected overview API with seller/workspace/product/order counts, subscription-state counts, and latest 100 seller workspaces.
- Added environment example and owner provisioning safety notes. No public owner registration is provided.
- Not yet implemented: payment ledger, 8% commission calculations/settlement, subscription mutation, seller suspension, and admin audit workflows. These must be implemented with transactional records and audited server-side controls.
- Validation: source files and ZIP packaging completed. A full TypeScript/build/database integration test was not run in this environment.


## V7 — 8% commission ledger (source added)
- Added a per-order commission ledger for delivered orders at 8% (800 basis points).
- Added owner-only APIs to generate missing entries, inspect aggregate totals, and record manual settlements with payment references.
- Added audit log records for ledger generation and paid status changes.
- Added commission summary and latest-entry table to the owner dashboard.
- Database migration and Prisma Client regeneration are required before running this version.
- No payment gateway, automatic money transfer, refund/reversal workflow, or production test has been completed.

## V8 — subscription administration
- Added owner-only subscription list and controls for manual activation/renewal, 3/7/14-day grace periods, suspension and cancellation.
- Activation requires a non-empty payment reference and records it on the subscription; this is explicitly a manual verification workflow, not an online payment gateway.
- Every subscription change creates owner audit records. The API validates plan, duration, grace period and reason fields.
- Added subscription payment reference and update timestamp to the Prisma schema. A database migration is required before deployment.
- Important remaining work: integrate a payment provider with signed webhooks, set real plan prices, enforce subscription access centrally across all seller APIs/pages, and test expiry/grace-period behavior before production.


## V9 — Subscription expiry enforcement
- Added configurable grace-period deadline (`gracePeriodEndsAt`) and migration.
- Expired ACTIVE subscriptions transition to GRACE_PERIOD; expired grace periods transition to SUSPENDED.
- Added seller-readable subscription status endpoint.
- Product APIs block paid product operations when subscription is suspended/cancelled.
- Audit events are recorded for automatic transitions.
- Enforcement is request-triggered; no cron scheduler or gateway webhook is configured yet.

## V10 — Owner-managed subscription pricing
- Added an Owner Admin-managed subscription plan catalogue for STARTER, GROWTH, and BUSINESS.
- Owner can manually edit each plan's monthly INR price; every change is audit-logged.
- New activations/renewals use the current configured price and save a price snapshot on the subscription. Existing subscriptions retain their recorded price when the catalogue price changes.
- A paid plan cannot be activated while its price is zero or the plan is inactive.
- Added Prisma migration `20261112071000_manual_subscription_pricing`.
- This remains manual price configuration and manual payment-reference verification; no payment gateway or automatic collection is connected.


## V11 — background subscription expiry scheduler
- Added authenticated cron endpoint at `/api/cron/subscriptions` to process ACTIVE and GRACE_PERIOD subscriptions in paginated batches.
- Added daily scheduled invocation (`15 0 * * *`, UTC) in `vercel.json`; host must support cron and have `SUBSCRIPTION_CRON_SECRET` configured.
- Improved expiry transition concurrency with conditional updates, audit logs only when a state transition actually occurs, and grace end anchored to the original subscription expiry.
- Cron run totals are audit-logged. Product API remains guarded; other paid seller routes must use the shared billing check when added.
- Not yet verified against a live PostgreSQL database or hosting cron. Full build/typecheck and integration tests remain required.

## V12 – Central seller subscription security
- Added `requirePaidTenantAccess` and preferred `requirePaidTenantUser` server helpers.
- Product listing and creation now use the same central auth + subscription gate.
- Seller dashboard reads subscription state, displays grace/suspension messaging, and disables product creation when access is blocked.
- Account billing/status, language, login and logout routes remain available for recovery.
- Documented mandatory guard usage for all future paid modules.
- Remaining: apply guard as each additional seller module is implemented; test all routes against ACTIVE, TRIAL, GRACE_PERIOD, SUSPENDED and CANCELLED states in a configured database.


## V14 package review — 26 November 2026

- Added `.github/workflows/ci.yml` to run dependency installation, Prisma Client generation, TypeScript checking and a Next.js production build on pushes, pull requests and manual dispatch.
- The workflow uses CI-only placeholder environment values; it does not connect to a production database or external OTP/payment/AI providers.
- The source archive contains a consolidated Prisma migration SQL file with the subscription pricing, grace-period and commission schema changes. A live PostgreSQL migration was not executed during this review.
- Trial duration is not defined in the supplied master specification or environment example. The registration route creates a `TRIAL` subscription without `currentPeriodEnd`; therefore a finite trial policy cannot safely be implemented until the owner confirms its duration.
- A local `npm install` was attempted for validation but did not complete within the available execution window. TypeScript, Next.js build, Prisma migration execution and end-to-end tests therefore remain unverified.
- This archive is a repaired testing package, not a production-ready release. Do not add real secrets to GitHub or deploy for real sellers until CI passes and the remaining integrations/security checks are completed.


## V14 multilingual language registry update — 26 November 2026

- The shared language registry now includes Rajasthani (`raj`) in addition to the 22 existing entries.
- Seller registration now reads its language choices from the shared registry instead of maintaining a separate hard-coded nine-language list.
- The existing translation dictionary still contains complete landing-page strings only for Marathi, Hindi and English. Other language choices currently fall back to English in dictionary-backed UI. This update does **not** claim full translation of all dashboards, forms, notifications, reports, help content or AI chat.
- The requested full multilingual rollout remains a required development task: prioritize the ten major Indian languages (Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada, Odia and Malayalam), plus Rajasthani, then the remaining registry languages. Review native-language wording before production.



## Confirmed priority languages for full translation

The owner selected these ten languages for the first complete translation rollout:
1. Hindi (`hi`)
2. Bengali (`bn`)
3. Marathi (`mr`)
4. Telugu (`te`)
5. Tamil (`ta`)
6. Gujarati (`gu`)
7. Punjabi (`pa`) — replaces Urdu in the priority ten
8. Kannada (`kn`)
9. Rajasthani (`raj`) — replaces Odia in the priority ten
10. Malayalam (`ml`)

English remains the default/base language. Urdu and Odia are not part of this first ten-language translation milestone. They remain in the broader language registry as optional choices unless the owner later asks to remove them entirely. This is a scope/priority update only; complete translations are not yet implemented.


## OTP/Login hardening update — 26 November 2026
- Added atomic one-time OTP consumption for login and registration to reduce concurrent OTP replay.
- Added a 10-second timeout around the configured OTP delivery provider call.
- OTP provider failure details are logged server-side; a generic service error is returned to the client.
- Live delivery still requires a configured provider URL/API key and real provider-specific setup.
- Online payment gateway remains unimplemented. Current subscription activation is manual after independent payment verification by Owner Admin. See `docs/PAYMENT_AND_AUTH_REMEDIATION_MR.md`.
- Build, database and live provider tests remain unverified.


## Owner decisions implemented — 26 November 2026
- OTP channel now includes `sms` for phone identifiers and `email` for email identifiers in the configured provider request. Both channels still require a provider endpoint that supports the documented contract.
- New seller TRIAL subscriptions now receive a seven-day `currentPeriodEnd`.
- Expired TRIAL subscriptions transition to SUSPENDED; missing subscriptions no longer grant paid-feature access.
- Added Razorpay order creation, Checkout client component, server-side HMAC signature verification, server-side captured-payment lookup, amount/currency/order matching, payment transaction persistence and subscription activation after verification.
- Manual payment remains Owner Admin verified activation. A seller-facing manual UTR submission UI is not implemented.
- Razorpay merchant account, credentials, database migration and live provider setup remain owner configuration tasks. Build and sandbox tests have not been run successfully in this environment.


## API Integration विस्तार (2026-11-26)
- OpenAI Responses API server wrapper आणि authenticated `/api/ai/assist` route जोडला.
- Owner-only integration readiness endpoint जोडला; API secrets कधीही client ला परत दिले जात नाहीत.
- SMS/Email, Razorpay, Shiprocket, IndiaMART, Amazon, Flipkart, Meesho आणि Shopify साठी environment/configuration registry जोडली.
- Amazon/Flipkart/Shopify/Meesho/IndiaMART/Shiprocket यांची पूर्ण live connector जोडणी व provider approval अजून बाकी आहे.
- Build/typecheck आणि sandbox integration tests अजून यशस्वी म्हणून प्रमाणित नाहीत.
