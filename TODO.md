# Project Tasks — Vishva Niketan Web Portal

Based on the project specification documents (**SRS v3.0**, **SRS v2.0**, **Terms of Reference (TOR)**, **Sitemap**, and **TekGeeks Technical Proposal**) and the current `frontend/` codebase.

---

## 1. Internationalization (i18n) & Multilingual Typography

### Architecture & Font System
- [x] Install and configure `i18next`, `react-i18next`, `i18next-browser-languagedetector`, and `i18next-resources-to-backend` (`frontend/src/i18n/index.ts`)
- [x] Create centralized script-based font, script, and language registries (`frontend/src/i18n/config/fonts.ts`, `scripts.ts`, `languages.ts`)
- [x] Implement English-first `:root` typography defaults and `[data-script]` CSS overrides (`frontend/src/styles/typography.css`, `script-fonts.css`)
- [x] Implement on-demand script font loading and automatic `html[lang]`, `html[dir]`, and `data-script` updates (`frontend/src/i18n/fontLoader.ts`)
- [x] Add `LanguageSelector` dropdown next to Donate in `Header.tsx` (with upward placement in mobile/tablet drawer and automatic search bar when `> 4` languages)

### Content Translation Wiring
- [x] Translate `Header`, `Footer`, and `HomePage` Hero & Upcoming Events headings/CTAs into English (`en`), Sinhala (`si`), and Tamil (`ta`) (`frontend/src/locales/*/common.json`)
- [ ] Translate remaining `HomePage` sections (vision pillars, Mirror Wall preview, Centre overview, contact strip)
- [ ] Translate `AboutPage` and sub-pages (`/about/founder`, `/about/history`, `/about/trust`, `/about/people`)
- [ ] Translate `ProgrammesPage`, `CentrePage`, `ResourcesPage`, and `ConnectPage`
- [ ] Add future languages (e.g. Japanese `ja`, Chinese `zh`) to `SUPPORTED_LANGUAGES` and `frontend/src/locales/`

*References: SRS v3.0 §1.1, TekGeeks Proposal §6–8 (pp. 7–9), `frontend/src/i18n/`, `frontend/src/locales/`.*

---

## 2. Backend, Database & CMS

### Infrastructure & Stack
- [ ] Confirm target backend stack: **Laravel (PHP v8.0+) + MariaDB/MySQL** (Proposal/TOR) vs. **Node.js / Next.js + PostgreSQL** (SRS v3.0)
- [ ] Initialize backend project structure and relational database schema
- [ ] Configure SQL injection and XSS protection (`nfr-5`)

### Authentication & RBAC
- [ ] Implement multi-role authentication (`Administrator`, `Vishva Niketan Management`, `Archivist`)
- [ ] Enforce 30-minute admin session timeout (`nfr-4`)

### CMS CRUD Modules
- [ ] Pages & static content management
- [ ] Programmes & events management
- [ ] Accommodations & room/hall capacity management
- [ ] Digital archives & media galleries management
- [ ] Bookings, volunteers, and donations management

*References: SRS v3.0 §2.4–2.5 (pp. 8–9), §3.1 (pp. 11–12), §5.3 (p. 15), §6.2 (p. 16); TekGeeks Proposal §3 (p. 6), Deliverables §2 (p. 21), Security (pp. 30–31); TOR §3.2.3 (p. 5); Sitemap Page 6.*

---

## 3. Booking, Capacity & Billing System

### Calendar & Availability
- [ ] Build interactive Event Calendar & Retreat Scheduler prioritizing Vishva Niketan-organized events before external group bookings
- [ ] Display live slot and room availability

### Booking Workflows & Rules
- [ ] Replace `/connect` redirects on booking CTAs with dedicated booking routes/flows
- [ ] Build **Residential Programme Booking** workflow
- [ ] Build **Facility Hire Only** workflow (Main A/C Hall, multimedia projector, screen)
- [ ] Build **Programme Booking** workflow
- [ ] Enforce capacity limits: block bookings exceeding **27 guests** for Kutis (`Metta`, `Karuna`, `Muditha`, `Upekkha`) and **30 guests** for the Dormitory
- [ ] Add mandatory `"Accept Guidelines"` (vegetarian/mindfulness rules) gate before booking confirmation (`nfr-3`)

### Billing & Notifications
- [ ] Implement dynamic LKR invoicing for room rates, Main Hall rentals (`LKR 21,000 + LKR 1,100/hr extra`), equipment (`Projector LKR 5,800`, `Screen LKR 2,650`), and vegetarian meal plans (Bed Tea, Breakfast, Lunch, Dinner, Snacks)
- [ ] Implement automated confirmation emails with booking references, receipts, and stay guidelines (previous SMTP commit `f1ed36a` was reverted in `4629f3c`)

*References: SRS v3.0 §1.4, §2.2 (pp. 5–7), §3.1 (p. 10), §4.1–4.2 (pp. 14–15), §5.2 (p. 15); TOR §2.2 (pp. 1–3), §3.2.4 (p. 5); TekGeeks Proposal §4 (pp. 6–7), §3.2 (p. 17); Sitemap Pages 2 & 5.*

---

## 4. Donation & Payment Gateway

- [ ] Create dedicated `/donate` route and donation form (currently Header "Donate" links to `/connect`)
- [ ] Integrate Internet Payment Gateway (IPG — Stripe, PayPal, or local IPG) for single payments
- [ ] Add compulsory transaction confirmation prompts and automated donor email receipts
- [ ] Build public Transparency / Impact Dashboard (fund utilization, annual reports slider, impact statistics)

*References: SRS v3.0 §2.2 (p. 7), §3.1 (p. 11), §4.2 (p. 15 `fr-6`); SRS v2.0 §3.3 (p. 13); TOR §3.1 (p. 4), §3.2.5 (p. 5), §3.3 (p. 6); TekGeeks Proposal §5 (p. 7), §3.3 (p. 17), Deliverables §4 (p. 22); Sitemap Pages 4 & 5.*

---

## 5. Interactive & Additional Frontend Features

### Interactive Modules
- [ ] **360° Virtual Tour** (Pannellum / Three.js) for Kutis, Main Hall, Peace Garden, and Bodhi Garaya
- [ ] **Mirror Wall** interactive page/section for posting and viewing visitor reflections and stories
- [ ] **Digital Archives & E-Library** with search/filtering by year/decade and category (`Reports`, `Newspaper Articles`, `Photographs`, `Maps`, `Audio/Visual`) and `Public` vs. `Research-Only` access control
- [ ] **Virtual Peace Museum** interactive gallery/sliders for Dr. A.T. Ariyaratne's awards, international achievements, and testimonials
- [ ] **Interactive Sri Lanka Activity Map** highlighting district-level Sarvodaya community projects with Residential Research inquiry support

### Missing Sitemap Pages
- [ ] **Volunteer** page (opportunities listing, detail pages, registration form)
- [ ] **Media** section (News & Updates, Blogs, Filterable Image/Video Gallery, Newsletters, Publications, Success Stories)
- [ ] **Impact & Reports** page (stats, infographics, annual reports)
- [ ] **Detail Pages** for individual Programmes, Events, and Rooms
- [ ] **Legal & Support** pages (FAQs, Terms & Conditions, Privacy Policy)

*References: SRS v3.0 §2.2, §3.1 (pp. 6–10), §3.3 (p. 13), §4.3 (p. 15), §6.1 (p. 16); TOR §2.3 (p. 3), §3.1 (pp. 4–5), §3.3 (p. 6); Sitemap Pages 1–6.*

---

## 6. Content, SEO, Accessibility & Production Readiness

### Content Cleanup
- [ ] Update `siteConfig.email` in `frontend/src/data/content.ts` from `ashinik.23@cse.mrt.ac.lk` to `info@vishvaniketan.org`
- [ ] Replace external `lh3.googleusercontent.com` and Unsplash placeholder images with official centre photography and videos
- [ ] Replace hardcoded May/June sample events on `HomePage.tsx` with live/CMS-driven events
- [ ] Wire `Footer.tsx` newsletter form and `ConnectPage.tsx` contact form to backend/email service

### SEO, Accessibility & Deployment
- [ ] Add per-page meta tags, Open Graph tags, and clean URLs (`nfr-7`)
- [ ] Integrate Google Analytics & Google Search Console
- [ ] Conduct WCAG 2.1 accessibility audit (`nfr-6`)
- [ ] Run end-to-end QA (functional, cross-browser, responsive, payment, and load testing)
- [ ] Configure production SSL/HTTPS hosting and prepare CMS training/documentation

*References: SRS v3.0 §1.1, §2.2 (pp. 4, 6), §3.3 (p. 13), §5.4 (p. 15); TOR §3.2.6 (pp. 5–6), §10 (p. 7); TekGeeks Proposal §6–8 (pp. 7–9), Delivery Period (pp. 25–26).*