# DIGITAL AI SUPPLIER — Master Requirements F1 ते F14

**दस्तऐवज आवृत्ती:** 2.0 | **दिनांक:** 26 नोव्हेंबर 2026  
**मुख्य ब्रँड:** DIGITAL AI SUPPLIER  
**उद्देश:** 12 नोव्हेंबरपासूनच्या F1–F14/V1–V14 चर्चेतील मुख्य मागण्या, नंतर मान्य केलेले बदल, IndiaMART चर्चा आणि 20 नोव्हेंबरच्या Master Requirement PDF मधील मुद्दे एकाच ठिकाणी ठेवणे.

> **महत्त्वाची स्पष्टता:** या ZIP मध्ये उपलब्ध V14 कोडबेस आणि खालील संपूर्ण आवश्यकता/अंमलबजावणी आराखडा आहे. प्रत्येक आवश्यकता प्रत्यक्ष कोडमध्ये पूर्ण झाली आहे असा अर्थ नाही. `FEATURE_MATRIX_F1-F14_MR.md` मध्ये विद्यमान कोड, प्रलंबित विकास आणि बाह्य अवलंबित्व वेगळे दाखवले आहेत. Build, live database, OTP delivery, Razorpay sandbox, marketplace APIs आणि end-to-end चाचण्या अद्याप प्रमाणित नाहीत.

## आधी निश्चित केलेले निर्णय

- OTP: **दोन्ही माध्यमे** — मोबाईल क्रमांक दिल्यास SMS OTP; ई-मेल दिल्यास Email OTP. एकाच लॉगिनसाठी दोन्हीकडे एकाच वेळी OTP पाठवणे अपेक्षित नाही. Provider ने दोन्ही channel contract समर्थित करणे आवश्यक.
- Payment: **दोन्ही** — Online gateway (या कोडमध्ये Razorpay integration skeleton) आणि Manual UPI/Bank Transfer + Owner/Admin verification.
- Free Trial: **7 दिवस**.
- Trial नंतरची Grace Period: **7 दिवस** (पूर्वीच्या चर्चेतील सेटिंग; Owner/Admin configurable ठेवायची).
- Paid access: Trial/Active/Grace Period मध्येच; Grace Period संपल्यावर Paid features बंद; payment सत्यापित झाल्यावर पुन्हा सुरू.
- प्राधान्य भाषांचे पहिले 10: Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Punjabi, Kannada, Rajasthani, Malayalam. English ही default/base भाषा. Urdu व Odia optional registry मध्ये राहू शकतात; पहिल्या 10 मध्ये नाहीत.
- 8% Commission: seller ने स्वतः जोडलेल्या पात्र उत्पादनांच्या विक्रीवर. अंतिम गणना आधार (कर/शिपिंग/रिफंड वजा करायचे का) Owner ने निश्चित करणे बाकी; तोपर्यंत financial settlement production मध्ये सुरू करू नये.
- AI ने कोणतीही खरेदी, पैसे खर्च, listing publish, किंवा महत्त्वाचा account/configuration बदल मानवी मंजुरीशिवाय करू नये.
- Marketplace/API जोडणी फक्त अधिकृत API, परवानगी आणि credentials मिळाल्यावर. API नसल्यास CSV/manual/demo flow; scraping किंवा अनधिकृत login automation नाही.
- मुख्य UI मोबाइल, लॅपटॉप आणि desktop responsive असावे.

---

## F1 — Brand, Website Shell आणि Platform Foundation
- नाव सर्वत्र `DIGITAL AI SUPPLIER`; जुने `AI Seller Hub` मुख्य brand म्हणून वापरू नये.
- Landing page, brand logo, navigation, public help/legal links आणि responsive shell.
- Multi-tenant SaaS रचना: एक Owner/Admin, अनेक स्वतंत्र Seller accounts/workspaces.
- Next.js + TypeScript frontend/backend, PostgreSQL + Prisma data layer; modular architecture.
- भविष्यात Android app/PWA कडे विस्तार करता येईल अशी API-first रचना.

## F2 — Registration, OTP, Login आणि Account Recovery
- Seller registration, secure login/logout, forgot/reset password, account verification.
- OTP अनिवार्य; phone → SMS, email → Email. OTP expiry, rate limiting, retry limits, one-time atomic consume, generic error responses.
- Seller account status: Active, Inactive, Suspended; Owner/Admin नियंत्रण.
- Owner/Admin public self-registration बंद; सुरक्षित provisioning द्वारे एकच primary owner.
- Provider secrets फक्त server environment मध्ये; GitHub/chat मध्ये कधीही नाही.

## F3 — Seller Profile, Workspace आणि Tenant Isolation
- नाव, फोन, email, shop/business name, पत्ता, GSTIN (लागू असल्यास), दुकानाचा फोटो/अतिरिक्त फोटो.
- बँक/पेमेंट माहिती सुरक्षित व आवश्यकतेपुरती; संवेदनशील माहिती encrypt/secure store करणे.
- प्रत्येक seller चा products/orders/customers/reports वेगळा; cross-tenant access रोखणे.
- Seller profile edit, language preference, account settings.

## F4 — Seller Dashboard आणि Storefront
- Products, orders, stores, stock, sales, खर्च, नफा, subscription आणि commission सारांश.
- नवीन/Pending/Processing/Delivered/Cancelled/Return orders सारखे KPI.
- AI recommendations, alerts, product performance.
- प्रत्येक seller साठी स्वतंत्र public storefront: shop name/logo, product photos, prices, descriptions, customer browsing/order flow.
- Storefront customization पुढील टप्प्यात; ग्राहक data privacy लागू.

## F5 — Product Catalogue आणि Inventory
- Product add/edit/delete/activate/deactivate; photos, title, description, category, SKU, cost, selling price, margin.
- Stock quantity, low-stock alerts, bulk management/import/export CSV.
- Seller स्वतःची उत्पादने add करून विकू शकतो.
- Product/order mutations मध्ये authenticated tenant आणि subscription checks.
- पुढे multi-warehouse आणि stock forecast.

## F6 — Marketplace Connectors
- Target platforms: Amazon, Flipkart, Meesho, Shopify, WooCommerce; भविष्यात इतर.
- प्रत्येक connector स्वतंत्र adapter/module; OAuth/API credentials, permission scope, token refresh, webhook verification.
- अधिकृत integration उपलब्ध नसल्यास CSV/manual import-export किंवा demo mode; प्रत्यक्ष sync असल्याचा खोटा दावा नाही.
- Listing/order/stock sync फक्त platform terms आणि seller permissions प्रमाणे.

## F7 — AI Product Research, Supplier Search आणि IndiaMART
- AI product ideas/trends, demand/competition/price comparison, estimated margin, risk score, budget suitability.
- Supplier search: supplier name/contact, MOQ, price, stock, quality/rating evidence, delivery/return terms.
- IndiaMART चे मान्य तीन उपयोग: (1) Supplier Finder, (2) Lead Integration, (3) Product Sourcing/Reselling.
- IndiaMART integration आराखडा: official API; Push real-time lead webhook + Pull historical/backup; HTTPS webhook validation; `UNIQUE_QUERY_ID` duplicate control; lead statuses; retries, logs, health monitoring.
- AI lead classification आणि draft replies Marathi/Hindi/English मध्ये; supplier/price/MOQ/profit comparisons.
- AI score/estimate ला हमी मानू नये; source/date दाखवावी. Supplier independently verify करावा.
- खरेदी किंवा supplier ला payment पाठवण्यापूर्वी seller ची स्पष्ट approval आवश्यक.

## F8 — Dropshipping / Zero-Inventory Workflow
- Seller order स्वीकारतो → supplier कडे fulfillment request → tracking/status update.
- Supplier थेट customer ला पाठवू शकतो; returns/refunds, delivery responsibility, product quality, tax आणि customer support स्पष्ट.
- Supplier switch, supplier settlement/records, per-order profit calculation.
- Seller approval शिवाय order/payment auto-commit नाही.

## F9 — Order, Customer, Return आणि Refund Management
- Order lifecycle: New, Pending, Confirmed, Processing, Shipped, Delivered, Cancelled.
- Tracking, customer contact/address (least necessary), order item/price/cost/shipping/fees.
- Return/refund/dispute workflow आणि audit trail.
- Sales reports व order-wise profit; cancelled/refunded orders commission reversal rules Owner कडून निश्चित.

## F10 — AI Marketing आणि Manual Marketing
- AI product title/description, SEO keywords, ad copy, social posts, promotional messages, festive creatives/banner briefs.
- AI marketing ON/OFF; Manual mode ने स्वतः content edit/create.
- Customer segment/product suggestions; publishingपूर्वी human approval.
- भविष्यात scheduled campaigns, performance analytics, WhatsApp/email only with provider permission and consent.

## F11 — Subscription, Trial, Billing आणि Payments
- Plans: Starter, Growth, Business; monthly/yearly; feature entitlements per plan.
- Owner/Admin can change plan prices and features; price snapshot on subscription; audit log.
- 7-day free trial; 7-day grace period; expiry scheduler; suspend paid features after grace; restore after verified payment.
- Online payment: Razorpay order creation + checkout + server-side signature verification + captured payment/order/amount/currency matching + transaction ledger. Webhooks/idempotency/reconciliation still need production hardening.
- Manual payment: UPI/bank transfer; Owner/Admin independently verifies UTR/reference and activates/renews. Seller-facing UTR submission workflow remains to be built.
- Payment receipt/history, pending/expiry alerts, failed payment handling.
- Do not paste API secrets into chat or commit `.env`; configure host secrets.

## F12 — 8% Commission, Settlements आणि Finance
- Seller-added product eligible sales on 8% commission; per-order ledger; owner summary; pending/paid settlement status.
- Seller reports: gross sales, costs, fees, shipping, returns, net profit.
- Owner reports: subscription income, commission income, refunds, settlements, expenses.
- Monthly/yearly, product-wise, seller-wise, downloadable CSV/PDF reports.
- Before real settlement, define commission base, GST/tax treatment, shipping, refunds, cancellations, failed delivery and payout responsibility; obtain professional tax/legal review.
- Automatic bank transfer not assumed; manual settlement until approved payment/payout provider.

## F13 — Owner/Admin Control, Support, Feedback आणि Notifications
- Owner dashboard: seller/store/product/order counts, account statuses, subscriptions, income, commission, payments, performance.
- Activate/deactivate/suspend/reactivate sellers; subscription plans/prices/features; payment verification; commission ledger; audit logs.
- Seller support ticket/message/call request; technical/payment/product categories, status, reply, FAQ/help.
- Seller suggestions/feature requests → Owner review → approve/reject; no unapproved feature rollout.
- Notifications: order/payment, pending/expiry/grace, stock/supplier, support/admin reply, updates, security alerts.
- AI problem detection may flag errors and propose fixes; production code/config/account/financial changes require Owner approval and audit record.

## F14 — Security, Multilingual, Operations, Testing आणि Deployment
- RBAC; tenant isolation; secure password hashing; OTP abuse controls; CSRF/session/cookie protections; input validation; rate limits; audit logs.
- API keys encrypted/server-side; secrets excluded from Git; least privilege; suspicious login alerts.
- Database backups/restore, migrations, monitoring, error logs, disaster recovery plan.
- Full interface translation: registration/login, menus, dashboards, products, orders, billing, reports, notifications, help, storefront, AI chat.
- First 10 translation languages listed above + English base; native review required. Current code has complete landing dictionary only in Marathi/Hindi/English; other languages fall back to English.
- CI: install, Prisma generate, typecheck, build; staging DB migration; unit/integration/e2e/security tests; mobile/desktop/browser checks.
- Deployment: GitHub + hosting (e.g. Vercel) + managed PostgreSQL + environment secrets + cron + domain/HTTPS.
- Do not call software production-ready until build, migrations, provider sandbox, security and end-to-end tests pass.

---

## Accepted IndiaMART technical details
1. Real-time Push webhook and historical Pull/backup sync.
2. HTTPS endpoint; validate provider authenticity/signature where supported.
3. Deduplicate leads using `UNIQUE_QUERY_ID`; retain raw event and normalized lead.
4. Lead status pipeline (new/contacted/qualified/quoted/won/lost/spam) with retry/error logs.
5. AI classification and reply drafts in Marathi/Hindi/English; human approval before sending.
6. Supplier comparison includes quoted price, MOQ, availability, shipping, quality evidence and expected margin.
7. Encrypt credentials server-side; monitor webhook health; never expose API keys in browser.
8. No product purchase or payment without explicit seller approval.

## भविष्यातील प्रस्ताव — स्वतंत्र मंजुरी आवश्यक
AI Voice Assistant; AI Business Advisor; sales forecasting/stock prediction; competitor analysis; automated product listing/order processing/customer replies; advanced marketing; GST invoice/tax reports; customer reviews/ratings; supplier fraud checks; multi-warehouse; referral system; seller training videos; custom reports; WhatsApp/email notifications; Android app; additional marketplaces/payment gateways. या सुविधा या ZIP मध्ये पूर्ण झाल्या आहेत असा दावा नाही.

## बाह्य अवलंबित्व आणि खर्च
- SMS OTP provider + Email provider (दोन्ही channels support).
- Razorpay merchant onboarding/KYC, test/live keys, webhook secret.
- PostgreSQL hosting, web hosting, domain/HTTPS, scheduled jobs/backups.
- Marketplace/IndiaMART official API approval and credentials.
- AI provider API/key and usage budget.
- Optional WhatsApp/email campaign provider.

## Release acceptance checklist
- [ ] `npm ci` / dependency install passes.
- [ ] `npx prisma generate` and migrations pass against staging PostgreSQL.
- [ ] TypeScript check and Next.js production build pass.
- [ ] Seller signup, SMS OTP, Email OTP, login/logout/reset tested.
- [ ] Tenant isolation and owner authorization tests pass.
- [ ] Trial day 1–7, grace day 1–7, suspension and paid restoration tested.
- [ ] Razorpay test payment and webhook/reconciliation tests pass.
- [ ] Manual UPI/Bank verification workflow tested.
- [ ] Commission calculation, refunds, settlements approved and tested.
- [ ] Marketplace and IndiaMART sandbox/official API tests pass.
- [ ] Translation review for all 10 priority languages.
- [ ] Mobile + desktop + security + backup/restore + monitoring tests pass.

**सध्याचा निष्कर्ष:** हे master scope आणि उपलब्ध V14 source package आहे; production release नाही.
