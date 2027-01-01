# Project Tasks — Vishva Niketan Web Portal

Updated from the latest team discussion and current `frontend/` codebase.

---

## 1. Journey Scroll Section & Virtual Tour Tab

- [x] Implement 4-frame parallax scroll entrance (`frontend/src/components/ui/ScrollEntranceHero.tsx`)
- [ ] Populate the scroll **"Journey"** section with official centre photos (keep it photo-based — do not embed the heavy virtual tour inside the scroll scene)
- [ ] Add a dedicated **"Virtual Tour"** navigation tab and `/virtual-tour` page integrating the client's virtual tour

---

## 2. Interactive Floor Map & Booth / Kuti Booking

- [ ] Receive the official floor map layout from the client
- [ ] Build an interactive movie-theater-style floor map selector so visitors can pick individual booths/rooms (Kutis)
- [ ] Highlight and support selecting the **tall-doorway booth (> 6 ft)** with a height note/filter for taller guests
- [ ] Track live booth availability and prevent double bookings

---

## 3. Payments, Bank Transfers, Events & Donations

- [ ] Support both **Payment Gateway (IPG)** and **Bank Transfer (receipt upload)** as payment options for **Event Registrations** and **Donations**
- [ ] Create dedicated event booking/payment flow and `/donate` flow (replacing `/connect` redirects)
- [ ] Separate **Payment Gateway** and **Bank Transfer** submissions in the Admin Panel so staff can review uploaded receipts and approve/reject them (for both Events and Donations)
- [ ] Generate a viewable/exportable **Approved Attendees List** for each event once payments/receipts are approved
- [ ] Send automated payment/approval confirmation emails and receipts via Brevo

---

## 4. Admin Panel Role Split, Domains & Notifications

- [ ] Split Admin Panel permissions cleanly by role (e.g., **General Admin** for events, programmes, and media vs. **Finance / Treasury** for payments, bank transfer approvals, and donations)
- [ ] Configure separate official email domains/addresses for Admin vs. Finance/Treasury and update `siteConfig.email` in `frontend/src/data/content.ts` (currently `ashinik.23@cse.mrt.ac.lk`)
- [ ] Finalize and implement cross-role linking/notifications between Finance and Admin (e.g., notifying Admin when a payment succeeds or Finance approves a receipt so event attendee lists stay in sync)

---

## 5. CMS Frontend Sync (Events, Programmes & Media)

- [x] Build Supabase-backed Admin Portal for Events, Programmes, Gallery, and Site Media (`Home`, `Founder`, `About`, `People`)
- [x] Wire published Events (`HomePage`), Programmes (`ProgrammesPage`), and Gallery (`GalleryPage`) from Supabase
- [x] Wire Contact form (`/api/contact`) and Footer Newsletter (`/api/newsletter`) with Brevo
- [ ] Sync CMS **Programmes** to `HomePage` ("Latest Programmes" section) and verify end-to-end that newly added Events and Programmes appear cleanly on the frontend
- [ ] Replace remaining placeholder images (`lh3.googleusercontent.com` / Unsplash) and hardcoded sample events with official photography and live CMS data

---

## 6. Security Hardening (Payment Gateway & Production)

- [ ] Implement payment gateway security: server-side webhook/signature verification, never trust client-side payment status, and hosted/tokenized checkout (no raw card data stored)
- [ ] Audit and harden Supabase **Row Level Security (RLS)** across all tables and store bank transfer receipts in a private storage bucket accessible only to authorized roles
- [ ] Enforce RBAC at the database/API level (Admin vs. Finance) and add admin session timeout
- [ ] Review and enable production security settings together: HTTPS/SSL, CSP & HTTP security headers, input validation/XSS protection, rate limiting on public/payment endpoints, and server-side-only secrets

---

## 7. Hosting & Commercial Deployment (AWS vs. Vercel)

- [ ] Confirm hosting plan with the client on the **27th** (AWS pay-as-you-go ~\$37–\$50/month; Vercel Hobby cannot be used commercially and is for testing/previews only)
- [ ] Set up commercial hosting on AWS (if approved), including migrating/hosting server-side API endpoints (`/api/contact`, `/api/newsletter`, payment webhooks) on AWS or Supabase Edge Functions
- [ ] Configure production domain, SSL/HTTPS, Brevo verified domain sender, and production environment variables

---

## 8. Languages & Localization (i18n)

- [x] Build auto-discovering i18n architecture, script-specific fonts, lining numerals, and `LanguageSwitcher` (`frontend/src/i18n/`)
- [x] Wire `en`, `si`, and `ta` translations across existing core public pages
- [ ] Export a Sinhala (`si.json`) transcript for review by the client's **Sinhala editor** and apply their corrections
- [ ] Complete and review Tamil (`ta.json`) translations (using Google Translate as baseline)
- [ ] Wire i18n for `GalleryPage` and all newly added pages (`Virtual Tour`, `Donate`, `Booking / Floor Map`), and code any remaining required languages
