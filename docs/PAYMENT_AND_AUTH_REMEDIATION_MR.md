# DIGITAL AI SUPPLIER — OTP, Login आणि Payment उपाययोजना

## OTP / Login मध्ये या आवृत्तीत केलेले कोड बदल
- OTP पडताळणीमध्ये एकाच OTP चा दोन समांतर विनंत्यांत पुन्हा वापर होऊ नये म्हणून atomic conditional consume (`updateMany`) जोडले.
- चुकीच्या OTP प्रयत्नांची वाढ मर्यादित अटींसह केली.
- Seller registration मध्ये OTP consume आणि account creation एकाच database transaction मध्ये ठेवले.
- OTP provider call ला 10 सेकंद timeout जोडला.
- Provider चे अंतर्गत error details ग्राहकाला न दाखवता server log मध्ये ठेवले.
- OTP delivery provider नसल्यास login/registration सुरक्षितपणे बंद राहते; कोणताही demo OTP किंवा bypass नाही.

## Deployment मध्ये आवश्यक OTP सेटअप
1. SMS किंवा email OTP देणारा अधिकृत provider निवडा.
2. त्या provider साठी सुरक्षित adapter/endpoint तयार करा. सध्याचा contract: authenticated JSON POST `{ to, code, expiresInMinutes }`.
3. Hosting environment मध्ये `OTP_PROVIDER_URL`, `OTP_PROVIDER_API_KEY`, `OTP_HASH_SECRET` (किमान 32 अक्षरे) आणि `SESSION_SECRET` (किमान 32 अक्षरे) सेट करा.
4. Provider कडून प्रत्यक्ष test OTP येतो का, expiry आणि चुकीचे OTP attempts तपासा.
5. भारतातील SMS मार्ग वापरताना provider कडील DLT/template/sender ID व संबंधित नियम पूर्ण करा. Email वापरताना domain authentication आणि delivery तपासा.

## Payment — सध्याची वास्तविक स्थिती
- या source release मध्ये online payment gateway जोडलेला नाही. `.env.example` मधील payment secret हे फक्त भविष्यातील राखीव placeholder आहे.
- सध्या Owner Admin प्रत्यक्ष बँक/UPI पेमेंट स्वतंत्रपणे पडताळून transaction reference नोंदवतो आणि subscription सक्रिय करतो.
- हा manual verification flow आहे; वेबसाइट स्वतः पैसे घेत नाही, UPI auto-check करत नाही किंवा पैसे transfer करत नाही.
- कोणताही UPI PIN, OTP, card PIN किंवा net-banking password वेबसाइटवर गोळा करू नका.

## सुरक्षित Online Payment जोडण्याचा पुढील टप्पा
1. भारतात उपलब्ध अधिकृत payment gateway आणि merchant account निवडा.
2. Gateway-hosted checkout वापरा; card/UPI credentials आपल्या सर्व्हरवर साठवू नका.
3. Server-side order creation व signed webhook verification लागू करा.
4. फक्त signature-verified, amount/currency/order-matched successful webhook नंतरच subscription सक्रिय करा.
5. Webhook idempotency, duplicate event protection, refund/cancel handling, reconciliation आणि audit logs जोडा.
6. Sandbox test cases पास झाल्यावरच production credentials सेट करा.

## अजून आवश्यक चाचण्या / मर्यादा
- या ZIP मध्ये TypeScript/Next.js build, PostgreSQL migration, real SMS/email delivery किंवा gateway sandbox चाचणी चालवलेली नाही.
- त्यामुळे हे बदल code-level hardening आहेत; live OTP/payment सेवा कार्यरत असल्याचा दावा नाही.
- OTP provider, database आणि gateway credentials deployment वेळीच अधिकृत खात्यांतून configure करावेत.
