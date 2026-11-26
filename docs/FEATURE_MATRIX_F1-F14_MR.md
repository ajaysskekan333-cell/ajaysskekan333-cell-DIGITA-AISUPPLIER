# F1–F14 Feature Matrix — विद्यमान कोड विरुद्ध बाकी काम

| Feature | उपलब्ध source मधील स्थिती | बाकी / मर्यादा |
|---|---|---|
| F1 Brand/Foundation | Next.js/TypeScript shell, brand assets, responsive CSS | Full UI/product completeness and deployment verification |
| F2 Auth/OTP | Registration/login/logout, OTP request/verify routes, atomic OTP consumption; phone/email channel routing | Real SMS + Email provider configuration, password recovery completion, end-to-end tests, abuse/security tests |
| F3 Profile/Tenant | Prisma tenant/workspace model and tenant helper | Complete profile fields/photos/bank info, comprehensive tenant isolation audit |
| F4 Dashboard/Storefront | Basic seller and owner dashboards | Full metrics, storefront/customer ordering, custom store controls |
| F5 Products/Inventory | Product API and basic dashboard listing/create | Full CRUD, images, bulk import/export, inventory alerts and all paid-route guards |
| F6 Marketplace | Connector type/interface starter | Official Amazon/Flipkart/Meesho/Shopify/WooCommerce connectors, OAuth, sync, webhooks, credentials |
| F7 AI + Supplier + IndiaMART | Marketplace type scaffolding only | AI research, supplier comparison, IndiaMART push/pull webhook, dedupe, lead pipeline, AI classification |
| F8 Dropshipping | Not implemented as complete workflow | Supplier fulfillment, tracking, returns, settlements, seller approval |
| F9 Orders/Returns | Basic schema references only | Full order lifecycle, customer records, tracking, return/refund/disputes |
| F10 Marketing | Not implemented as complete workflow | AI content generation, manual editor, campaign approvals, channel integration |
| F11 Billing | 7-day trial expiry logic, 7-day grace policy support, Razorpay order/verify routes and payment transaction model; manual owner verification logic | Seller UTR submission page, Razorpay sandbox/webhook hardening, real keys, migrations and tests; payment provider setup |
| F12 Commission/Finance | Owner commission ledger APIs/panel; 8% basis points in existing code | Confirm legal calculation basis, refunds/reversals, seller finance reports, settlement workflow audit |
| F13 Admin/Support | Owner overview, subscription and commission controls, audit structures | Complete support ticket/call, feedback approval, notifications, automated problem detection |
| F14 Security/i18n/Ops | Shared subscription guard, CI workflow, language registry, migrations, docs | Full security audit, verified CI/build, backup/restore, 10 full translations (currently full landing dictionary only mr/hi/en), monitoring and live deployment |

## अटळ बाह्य सेटअप
- SMS आणि Email OTP साठी provider endpoint/API key.
- Razorpay merchant account/KYC आणि test/live credentials.
- PostgreSQL database URL आणि hosting secrets.
- Marketplace/IndiaMART official API approvals and credentials.
- AI provider key and budget.

## महत्त्वाची चाचणी नोंद
या archive ची ZIP integrity तपासली आहे. मात्र npm install पूर्ण न झाल्याने TypeScript, Next.js build, Prisma live migration, provider delivery, Razorpay sandbox, marketplace APIs आणि e2e tests यशस्वी झाल्याचा दावा नाही. Production deployment आधी CI workflow green असणे आवश्यक.
