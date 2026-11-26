/** Server-side integration readiness. Never return secret values to clients. */
export type IntegrationState = 'READY' | 'MISSING_CREDENTIALS' | 'MANUAL_APPROVAL_REQUIRED' | 'NOT_IMPLEMENTED';
export interface IntegrationStatus { key: string; label: string; state: IntegrationState; missing: string[]; note: string; }
const has = (key: string) => Boolean(process.env[key]?.trim());
function item(key: string, label: string, vars: string[], note: string, stateIfMissing: IntegrationState = 'MISSING_CREDENTIALS'): IntegrationStatus {
  const missing = vars.filter((v) => !has(v));
  return { key, label, state: missing.length ? stateIfMissing : 'READY', missing, note };
}
export function getIntegrationStatuses(): IntegrationStatus[] {
  return [
    item('database','PostgreSQL Database',['DATABASE_URL'],'Core application database.'),
    item('otp','OTP delivery (SMS/Email)',['OTP_PROVIDER_URL','OTP_PROVIDER_API_KEY'],'Configure a provider endpoint that supports both SMS and Email; send by channel.'),
    item('razorpay','Razorpay Online Payments',['RAZORPAY_KEY_ID','RAZORPAY_KEY_SECRET'],'Use Test keys first; live activation requires merchant KYC.'),
    item('ai','OpenAI API',['OPENAI_API_KEY'],'Server-side AI assistant and product analysis; API usage is billed separately.'),
    item('email','Transactional Email',['EMAIL_PROVIDER_URL','EMAIL_PROVIDER_API_KEY'],'Optional dedicated email provider for receipts and notifications.'),
    item('sms','SMS Provider',['SMS_PROVIDER_URL','SMS_PROVIDER_API_KEY'],'Optional dedicated SMS provider; DLT/template approval may be required in India.'),
    item('shiprocket','Shiprocket Shipping',['SHIPROCKET_EMAIL','SHIPROCKET_PASSWORD'],'Requires a Shiprocket account and API access.'),
    item('indiamart','IndiaMART Supplier Leads',['INDIAMART_API_KEY'],'API access and permissions must be obtained from IndiaMART.'),
    item('amazon','Amazon SP-API',['AMAZON_CLIENT_ID','AMAZON_CLIENT_SECRET','AMAZON_REFRESH_TOKEN','AMAZON_SELLER_ID'],'Seller authorization, marketplace roles and Amazon approval required.', 'MANUAL_APPROVAL_REQUIRED'),
    item('flipkart','Flipkart Seller API',['FLIPKART_CLIENT_ID','FLIPKART_CLIENT_SECRET'],'Seller account/API access approval required.', 'MANUAL_APPROVAL_REQUIRED'),
    item('meesho','Meesho Integration',[],'Connect only through an official/authorized API or approved data export.', 'NOT_IMPLEMENTED'),
    item('shopify','Shopify Admin API',['SHOPIFY_CLIENT_ID','SHOPIFY_CLIENT_SECRET'],'Shopify app installation and store-owner authorization required.', 'MANUAL_APPROVAL_REQUIRED'),
  ];
}
