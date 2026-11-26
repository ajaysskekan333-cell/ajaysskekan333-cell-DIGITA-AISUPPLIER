# सुरुवात येथे करा — DIGITAL AI SUPPLIER

1. `MASTER_REQUIREMENTS_F1_TO_F14_MR.md` — सर्व चर्चेतील मुख्य F1–F14 आवश्यकता व निर्णय.
2. `FEATURE_MATRIX_F1-F14_MR.md` — काय source मध्ये आहे आणि काय बाकी आहे.
3. `INDIAMART_INTEGRATION_PLAN_MR.md` — IndiaMART चे तीन मान्य उपयोग आणि integration plan.
4. `DIGITAL_AI_SUPPLIER_Master_Requirement_Discussion_Marathi.pdf` — 20 नोव्हेंबरचा मूळ चर्चा PDF.
5. `OTP_LOGIN_PAYMENT_SETUP_MR.md` आणि `FINAL_SETUP_MR.md` — environment व deployment setup.
6. `.env.example` फक्त नमुना आहे. वास्तविक keys GitHub मध्ये commit करू नका.

## सध्याचा code package
हा consolidated V14 source आहे. यात registration/login, basic dashboards, products API, owner subscription/commission controls, subscription expiry, 7-day trial logic, OTP channel selection आणि Razorpay order/verification code आहे. अनेक F1–F14 modules अजून फक्त requirements/architecture आहेत; feature matrix पहा.

## प्रथम करायचे
- ZIP extract करून GitHub repository मध्ये upload करण्यापूर्वी जुन्या repo ची backup घ्या.
- `.env` किंवा कोणतेही real API secrets upload करू नका.
- Hosting वर PostgreSQL + environment variables configure करा.
- CI workflow पास झाल्याशिवाय live sellers साठी वापरू नका.
- SMS/email provider आणि Razorpay test mode मध्ये तपासा.
