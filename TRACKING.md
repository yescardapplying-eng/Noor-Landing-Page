# Google Tag Manager, GA4 & Google Ads Conversion Tracking Guide

## 1. Environment Variables
Set these public variables in `d:\Noor Landing Page\.env.local` (or your hosting provider):
- `NEXT_PUBLIC_GTM_ID` (e.g. `GTM-XXXXXXX`) — Recommended when managing GA4 + Google Ads inside GTM.
- OR `NEXT_PUBLIC_GA4_ID` + `NEXT_PUBLIC_GOOGLE_ADS_ID` + `NEXT_PUBLIC_GOOGLE_ADS_LABEL` if loading `gtag.js` directly without GTM.

## 2. Implemented `dataLayer` Events (No PII)
All events are pushed to `window.dataLayer` without personal names, mobile numbers, or emails:

| Event Name | When Fired | Parameters |
|---|---|---|
| `quote_cta_click` | Clicking any "Get a Free Quote" CTA | `cta_location` |
| `package_selected` | Clicking any website package CTA | `package_name`, `package_price` |
| `form_start` | First focus/interaction inside `#enquiry-form` | `form_name` |
| `portfolio_view` | Opening a portfolio preview or clicking View Website | `project_slug`, `project_type` |
| `whatsapp_click` | Clicking any WhatsApp CTA | `cta_location` |
| `phone_click` | Clicking any `tel:` CTA | `cta_location` |
| `form_submit_success` | Fired on `/thank-you?ref=...` ONLY after PostgreSQL save confirms | `transaction_id`, `package_name` |
| `generate_lead` | Fired once per `lead_reference` on `/thank-you` | `transaction_id`, `currency: 'INR'`, `lead_type` |

## 3. Duplicate Conversion Prevention
- `form_submit_success` and `generate_lead` only fire on `/thank-you` when the URL `?ref=` matches the verified database submission saved in `sessionStorage` (`nw_last_submission`).
- Refreshing `/thank-you` or visiting `/thank-you` directly does NOT fire a duplicate conversion (`nw_conv_fired_<ref>` guard + `transaction_id: leadReference`).

## 4. Configuring GTM Triggers & Tags
1. **Primary Google Ads Conversion Tag**:
   - Trigger Type: **Custom Event** -> Event name: `generate_lead`
   - Conversion ID & Label: From your Google Ads Conversion Action (`Website Lead Submission`)
   - Transaction ID: Data Layer Variable `transaction_id` (prevents duplicates in Google Ads).
2. **GA4 Event Tags**:
   - Trigger on `generate_lead` (Primary Lead), `whatsapp_click`, `phone_click`, `package_selected`, `form_start` (Secondary engagement events).
3. **Offline Conversion Imports (Qualified / Converted Leads)**:
   - In Noor Admin Portal (`/admin/analytics`), click **Export Offline Conversions CSV**.
   - It exports `Google Click ID` (`gclid`), `Conversion Name` (`Qualified Website Lead` / `Converted Website Customer`), `Conversion Time` (`+0530` IST), and `Conversion Value` (`INR`).

## 5. Testing with GTM Preview & Tag Assistant
1. Open [Google Tag Assistant](https://tagassistant.google.com/) and connect to your landing page URL (or `http://localhost:3000`).
2. Click a package card -> verify `package_selected` fires.
3. Click inside the form -> verify `form_start` fires once.
4. Submit a valid enquiry -> verify redirect to `/thank-you?ref=NW-...` and confirm `form_submit_success` + `generate_lead` fire **once**.
5. Refresh `/thank-you` -> confirm `generate_lead` does **not** fire again.
