# IndiaMART Integration Plan — DIGITAL AI SUPPLIER

## मंजूर उपयोग
1. Supplier Finder — उत्पादनानुसार supplier शोधणे.
2. Lead Integration — IndiaMART मधील buyer enquiries/lead प्राप्त व व्यवस्थापित करणे.
3. Product Sourcing/Reselling — supplier quote, MOQ, availability आणि margin तुलना करून resale workflow.

## Data flow
- Push: IndiaMART अधिकृत webhook → HTTPS endpoint → authenticity validation → raw event store → normalize lead → deduplicate by `UNIQUE_QUERY_ID` → seller workspace queue.
- Pull: authorised API sync for historical/backfill/recovery; cursor/time-window checkpoint; duplicate protection.
- Lead statuses: NEW, CONTACTED, QUALIFIED, QUOTED, WON, LOST, SPAM.
- Failures: retry with backoff, dead-letter/error log, admin alert, webhook health dashboard.
- AI: classify category/intent/urgency; draft Marathi/Hindi/English response; seller must approve before send.
- Sourcing: compare supplier name, quote, MOQ, stock, quality evidence, dispatch, freight, returns, tax and estimated margin.

## Security and controls
- Only official API and approved credentials; never scrape or automate consumer login.
- Secrets server-side and encrypted; redact logs; validate webhook authenticity where provider supports it.
- Tenant ownership checks on every lead and supplier record.
- No purchase, supplier payment, order confirmation or outbound message without explicit seller approval.
- Maintain consent, opt-out and applicable privacy/marketing compliance.

## Not yet implemented
This is an integration design only. Current source does not contain a production IndiaMART connector, webhook endpoint, lead UI, supplier search engine or AI reply workflow. Obtain current API documentation/approval and test credentials before implementation.
