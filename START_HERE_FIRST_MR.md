# DIGITAL AI SUPPLIER V2.0 — सुरुवात येथे करा

## वेबसाइट टेस्ट करण्यासाठी
1. ZIP extract करून `digital-ai-supplier` folder उघडा.
2. Node.js 22 LTS आणि PostgreSQL database आवश्यक आहे.
3. `.env.example` ची copy `.env` नावाने करा. `DATABASE_URL`, `SESSION_SECRET` (किमान 32 characters), `OTP_HASH_SECRET` आणि `OWNER_ADMIN_EMAIL` भरा.
4. Terminal मध्ये `npm install` चालवा.
5. `npx prisma generate` आणि `npx prisma migrate deploy` चालवा.
6. `npm run typecheck` आणि `npm run build` चालवा.
7. `npm run dev` चालवा आणि `http://localhost:3000` उघडा.
8. Seller registration करून OTP provider जोडलेला असल्यास OTP verify करा. OTP provider नसल्यास प्रत्यक्ष OTP पाठवला जाणार नाही.
9. Dashboard मध्ये Product Management आणि `AI Product Trend Radar & Dropshipping` उघडा.

## AI Trend Radar
- Dashboard वरून manually 50 product ideas तयार करता येतात.
- AI API वापरण्यासाठी `OPENAI_API_KEY` सेट करा.
- प्रत्येक कल्पना ही सुरुवातीची lead आहे; मागणी, Supplier, किंमत आणि stock live verified नाहीत.
- रोजची automation hosting cron `/api/cron/daily-trends` द्वारे चालते. `DAILY_TRENDS_CRON_SECRET` किंवा `CRON_SECRET` configure करा.

## सुरक्षितता
- API keys, database passwords, OTP secrets किंवा payment secrets ZIP मध्ये/ GitHub source मध्ये टाकू नका.
- AI-generated supplier माहितीवर पैसे पाठवण्यापूर्वी स्वतंत्र पडताळणी करा.
- Dropshipping draft म्हणजे supplier कडे ऑर्डर गेलेली नाही. प्रत्यक्ष खरेदी आणि पेमेंटला तुमची मंजुरी व अधिकृत integration आवश्यक.
- Production मध्ये वापरण्यापूर्वी CI, database migration, OTP, Razorpay sandbox, tenant isolation आणि security tests पास करा.

## Update / Edit
- Product आणि Trend Inbox मधील नोंदी edit/delete करता येतात.
- Code update साठी GitHub branch/commit, CI test, backup आणि owner approval वापरा. AI ला थेट live production code बदलण्याची परवानगी दिलेली नाही.
