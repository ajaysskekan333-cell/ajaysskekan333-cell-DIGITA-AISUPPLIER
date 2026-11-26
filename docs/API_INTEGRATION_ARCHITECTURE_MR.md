# DIGITAL AI SUPPLIER — API Integration Architecture (मराठी)

## उद्दिष्ट
सर्व बाह्य सेवा स्वतंत्र adapter/configuration मधून जोडणे. एखादा provider बदलल्यास core seller/admin प्रणाली बदलण्याची गरज कमीत कमी ठेवणे.

## या आवृत्तीत प्रत्यक्ष जोडलेले
- Razorpay Standard Checkout: order creation आणि server-side signature/payment verification (Test credentials आवश्यक).
- OTP provider bridge: SMS किंवा Email channel नुसार OTP पाठवण्याचा provider endpoint.
- OpenAI Responses API: `/api/ai/assist` हा authenticated server route; `OPENAI_API_KEY` आवश्यक.
- Owner-only integration readiness: `GET /api/owner/integrations`; secrets कधीही response मध्ये दिले जात नाहीत.
- Marketplace type contracts आणि provider readiness configuration.

## पुढील connectors साठी तयार ठेवलेली संरचना (अजून live API integration नाही)
- Amazon SP-API, Flipkart Seller API, Shopify Admin API.
- Meesho: अधिकृत/परवानगी असलेला API किंवा मान्य CSV export उपलब्ध असेल तेव्हाच.
- IndiaMART: API access आणि account permission IndiaMART कडून मंजूर झाल्यावर.
- Shiprocket: account/API access आणि provider adapter पूर्ण केल्यावर.
- Dedicated SMS आणि Email providers.

## API keys कशा ठेवायच्या
1. `.env.example` फक्त नमुना आहे. त्याची कॉपी `.env` म्हणून करा.
2. खरी keys GitHub मध्ये commit करू नका; hosting provider च्या Environment Variables/Secrets मध्ये ठेवा.
3. `NEXT_PUBLIC_` prefix असलेल्या variable मध्ये secret ठेवू नका.
4. आधी Sandbox/Test keys वापरा. सर्व चाचण्या झाल्यावरच Live credentials लावा.
5. Keys कधीही ChatGPT किंवा सार्वजनिक screenshot मध्ये पाठवू नका.

## सुरक्षा आणि स्थिरतेचे नियम
- सर्व बाह्य API calls backend वरूनच.
- प्रत्येक request ला timeout; user-facing error मध्ये secret किंवा provider response body दाखवू नये.
- Read calls साठी मर्यादित retry/backoff पुढे adapter मध्ये लागू करता येईल. Payment/order write calls अंधाधुंद retry करू नयेत; idempotency key आवश्यक.
- Webhook signature पडताळणी, replay protection, rate limiting, audit logs आणि credential encryption प्रत्येक connector live करण्यापूर्वी आवश्यक.
- API version pin करणे आणि provider deprecation/permission बदलांचे monitoring आवश्यक.

## महत्त्वाची मर्यादा
API framework तयार असणे म्हणजे तृतीय-पक्ष खात्याची मंजुरी किंवा API entitlement मिळणे नव्हे. प्रत्येक marketplace/supplier कडून अधिकृत access, scopes, app review आणि test credentials मिळाल्यावरच संबंधित adapter पूर्ण करता येईल. कोणतीही रचना भविष्यातील सर्व provider outages किंवा API बदल टाळण्याची हमी देऊ शकत नाही.

## चाचणी आदेश
```bash
npm install
npx prisma generate
npm run typecheck
npm run build
```
हे आदेश या पॅकेजमध्ये प्रत्यक्ष execute करून यशस्वी झाल्याची खात्री अजून केलेली नाही. Deployment आधी CI आणि sandbox end-to-end tests अनिवार्य आहेत.
