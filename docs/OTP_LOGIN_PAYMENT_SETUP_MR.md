# DIGITAL AI SUPPLIER — OTP, Login आणि Payment निर्णय व सेटअप

## निश्चित केलेले व्यावसायिक निर्णय
- OTP: SMS आणि Email दोन्ही. वापरकर्त्याने Email दिल्यास Email channel; मोबाईल दिल्यास SMS channel वापरला जातो.
- Payment: Manual UPI/Bank transfer आणि Online Gateway दोन्ही.
- नवीन Seller Trial: 7 दिवस.
- Trial संपल्यानंतर paid features बंद; subscription पुन्हा सुरू करण्यासाठी पेमेंट आवश्यक.
- Paid subscription संपल्यावर आधीच्या धोरणानुसार 7 दिवसांचा grace period.

## OTP Provider
`OTP_PROVIDER_URL` आणि `OTP_PROVIDER_API_KEY` हे तुमच्या निवडलेल्या transactional SMS/Email provider कडे निर्देशित केले पाहिजेत. सध्याचा server contract authenticated JSON POST आहे:
`{ to, channel: 'sms' | 'email', code, expiresInMinutes: 5 }`.
Provider ला `channel` नुसार SMS किंवा Email प्रत्यक्ष पाठवता आले पाहिजे. एक generic endpoint वापरत असल्यास त्यात दोन्ही delivery adapters configure करा. Provider credentials नसल्यास OTP पाठवला जाणार नाही; कोणताही fixed/demo OTP नाही.

## Online Payment — Razorpay
या आवृत्तीत Razorpay Orders API, Checkout launch आणि server-side payment verification जोडले आहे. Server-side verification:
- स्थानिक database मधील order शी logged-in seller चा tenant जुळतो का तपासते.
- Checkout signature HMAC-SHA256 ने तपासते.
- Razorpay Payment API मधून payment status `captured`, order id, amount आणि currency पुन्हा तपासते.
- पडताळणी यशस्वी झाल्यानंतरच subscription सक्रिय करते.
- Duplicate processing रोखण्यासाठी payment transaction status conditional update करते.

`.env` मध्ये खालील गोष्टी hosting dashboard मध्ये configure करा:
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `DATABASE_URL`
- `SESSION_SECRET`
- `OTP_HASH_SECRET`
- `OTP_PROVIDER_URL`
- `OTP_PROVIDER_API_KEY`

पहिले Razorpay Test Mode keys वापरा. Live keys कधीही GitHub मध्ये commit करू नका. Razorpay Dashboard मधील auto-capture/payment capture setting सक्षम असल्याची खात्री करा; code फक्त `captured` payment वर subscription सुरू करतो.

## Manual Payment
Manual UPI/Bank Transfer हा विद्यमान Owner Admin verification flow आहे:
1. Seller ने Owner/Admin ने दिलेल्या अधिकृत UPI/Bank तपशीलांवर पैसे भरावेत.
2. UTR/Transaction Reference आणि रक्कम Admin कडे पाठवावी.
3. Admin ने स्वतःच्या बँक/UPI खात्यात credit पडताळावा.
4. Owner Admin dashboard/API मधून `activate` कृतीने plan आणि कालावधी सक्रिय करावा.
कधीही UPI PIN, OTP, CVV किंवा net-banking password विचारू नका. Screenshot किंवा ग्राहकाने दिलेला reference एकटाच payment proof मानू नका.

## Trial आणि subscription वर्तन
- Registration वेळी `TRIAL` subscription ची समाप्ती 7 दिवसांनी सेट होते.
- Trial expiry झाल्यावर server-side refresh subscription ला `SUSPENDED` करतो.
- `NO_SUBSCRIPTION` ला paid feature access मिळत नाही.
- Trial, ACTIVE, GRACE_PERIOD मध्ये paid feature access चालू असतो; grace संपल्यावर suspension लागू होते.

## Migration आणि deployment checklist
1. नवीन code GitHub वर upload करा.
2. Hosting environment variables सेट करा; secrets `.env` किंवा GitHub code मध्ये ठेवू नका.
3. `npx prisma migrate deploy` चालवा.
4. `npx prisma generate` आणि `npm run typecheck`, `npm run build` चालवा.
5. Razorpay Test Mode मध्ये successful, failed, cancelled आणि duplicate callback cases तपासा.
6. SMS व Email दोन्ही OTP प्रत्यक्ष पाठवून तपासा.
7. Trial end date manually test database मध्ये expired करून feature gate तपासा.
8. सर्व tests पास झाल्यावरच production keys वापरा.

## उर्वरित मर्यादा
- Razorpay account, merchant KYC, bank settlement setup आणि Test/Live API keys मालकाने स्वतः तयार करणे आवश्यक.
- OTP provider-specific payload contract/provider adapter account details नुसार configure करणे आवश्यक.
- Manual payment seller-facing submission UI अद्याप जोडलेली नाही; सध्याचा flow Owner Admin द्वारा पडताळणी आणि activation असा आहे.
- CI/build, migration, live OTP delivery आणि Razorpay sandbox test या runtime मध्ये पूर्णपणे चालवलेल्या नाहीत. त्यामुळे हा integration code तयार आहे, पण production activation पूर्वी प्रत्यक्ष चाचणी आवश्यक आहे.

- Migration `20261126091000_seven_day_trial_expiry` sets an end date for legacy TRIAL subscriptions that previously had no end date (7 days from tenant creation).
