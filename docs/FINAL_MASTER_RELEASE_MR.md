# DIGITAL AI SUPPLIER — AI Business Automation V2.0

ही आवृत्ती आधीच्या V1.0.1 source वर आधारित testing package आहे. यात 20 नोव्हेंबर 2026 चा Master Requirement PDF आणि 26 नोव्हेंबरपर्यंतचे owner decisions संदर्भ म्हणून समाविष्ट आहेत.

## या ZIP मध्ये प्रत्यक्ष जोडलेले
- विद्यमान Seller registration/login, OTP challenge, 7-day trial, subscription controls, Razorpay checkout/verification source, owner console, commission ledger, language registry आणि product dashboard.
- Product create/list तसेच tenant-scoped edit/delete API.
- AI Product Trend Radar: प्रत्येक generation वेळी 50 AI-generated product research leads; Inbox मध्ये status, edit, approve, reject आणि delete.
- Supplier Directory: tenant-scoped supplier lead नोंदी.
- Dropshipping Order Draft: खरेदी खर्च, विक्री किंमत, supplier आणि quantity नोंद; draft तयार होतो, प्रत्यक्ष खरेदी/पेमेंट होत नाही.
- Daily Trends cron endpoint व Vercel daily schedule.
- CI workflow: install, Prisma generate, typecheck आणि production build.
- जुन्या PDF requirement document आणि integration setup notes.

## मर्यादा स्पष्टपणे
- 50 प्रॉडक्ट म्हणजे AI ने तयार केलेल्या संशोधन कल्पना; live market demand, supplier, availability, cost किंवा trend यांची हमी नाही. सध्याच्या आवृत्तीत Google Trends/Meesho/Flipkart/Amazon/IndiaMART चा live connector जोडलेला नाही.
- Daily automation साठी OPENAI_API_KEY, DAILY_TRENDS_CRON_SECRET, hosting cron आणि PostgreSQL migration आवश्यक.
- Supplier Directory ही स्वतः पडताळायची नोंद आहे. कोणत्याही supplier ची verification आपोआप होत नाही.
- Dropshipping order हा फक्त draft आहे. खरेदी, UPI/payment, supplier dispatch, courier label, live tracking, return/refund यासाठी अधिकृत API/करार/credentials आणि पुढील development आवश्यक.
- SMS/Email OTP provider, Razorpay merchant keys, production database, marketplace APIs आणि Shiprocket अजून प्रत्यक्ष account credentials सह configure/test केलेले नाहीत.
- 10 भाषांची निवड/registry आहे; संपूर्ण प्रत्येक screen चे native-reviewed translation पूर्ण असल्याचा दावा नाही.
- Auto-update म्हणजे GitHub CI आणि hosting deployment pipeline. AI थेट production code बदलत नाही. Code change review, tests, backup आणि owner approval नंतर deploy करावा.
- 8% commission ledger source आहे; tax/refund/cancel policy आणि payout workflow production audit करणे बाकी.

## Local setup
1. Node.js 22 LTS आणि PostgreSQL database तयार करा.
2. `.env.example` ची copy `.env` करा. सर्व secrets स्वतः generate करा; ZIP/GitHub मध्ये secrets commit करू नका.
3. `npm install`
4. `npx prisma generate`
5. `npx prisma migrate deploy`
6. `npm run typecheck`
7. `npm run build`
8. `npm run dev` — browser मध्ये `http://localhost:3000` उघडा.

## Daily AI research setup
- `.env` मध्ये `OPENAI_API_KEY`, `OPENAI_MODEL` आणि स्वतंत्र random `DAILY_TRENDS_CRON_SECRET` सेट करा.
- Vercel/hosting cron schedule `/api/cron/daily-trends` रोज UTC 01:30 वाजता invoke करेल. Hosting मध्ये `Authorization: Bearer <DAILY_TRENDS_CRON_SECRET>` header पाठवणारी schedule/job configure करा. Provider custom Authorization header देत नसेल तर स्वतःचा secured scheduler वापरा.
- Dashboard → AI Product Trend Radar येथे manually 50 suggestions तयार करता येतील.

## Test checklist
- Registration, OTP delivery/verification, login/logout.
- Tenant A ला Tenant B चा data दिसत नाही याची पडताळणी.
- 7-day trial, subscription expiry, grace period, suspended access.
- Product create/edit/delete.
- AI 50 suggestions create, review, edit, approve/reject/delete.
- Supplier create/list आणि dropship draft create.
- Razorpay sandbox, webhook/signature, amount matching.
- Mobile/desktop responsive checks, CI, database migration and backups.

ही testing build आहे; production-ready किंवा पूर्ण live integrations असल्याचा दावा नाही.
