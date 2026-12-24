# NUVOSID Technology website: audit and changes (December 2026)

All changes are local and uncommitted. Nothing has been deployed or pushed.

## 1. Audit findings (before)

| Area | Issue found |
|---|---|
| Branding | "NUVOSID TECH" was used as the company name (metadata, hero, about, footer, emails, legal). The logo artwork contained a **®** mark. |
| Home | Unsupported stats: "99.9% uptime", "<1s load time", "8+ disciplines", "24h response time". Mobile-app and AI services were promoted, but the company does not offer them. The social media marketing vertical was missing entirely. |
| Services | Eight services, including Mobile Apps, UI/UX and AI & Automation, which are not offered. Fake metrics such as "100/100", "WCAG 2.2" and "Auto-Scale". There was no marketing package and no branding service. |
| About | Claims about "Enterprises", industries (Fintech, Healthcare, SaaS, Logistics…) and a "team of strategists". The team section claimed "decades of experience". |
| Our Work | Three invented concept projects (Aura Nexus, Verdant Pay, Synapse Genomic). |
| Testimonials | Three placeholder testimonials ("Client Name", "Role, Company Name") shown on Home, About and Our Work. |
| Careers | Four fake job openings, a fake hiring process, "Send Your CV" / "Apply Now" buttons and a résumé upload form. |
| Gallery | Stock photos captioned as "The studio", "Sprint planning", "Demo days" (presented as NUVOSID's own office). |
| Social links | LinkedIn / X / Instagram / GitHub badges with no real profiles behind them. |
| Contact | Gmail web-compose links instead of mailto. Response time promised ("within one business day"). Budget was a US-dollar dropdown, and only 3 fields were required. |
| Legal | A "Template copy" banner, "Last updated: To be confirmed", and analytics claims that the site doesn't actually do. |
| SEO | No robots.txt and no share image. Generic titles and descriptions. No local keywords. `og:locale` was en_US. |

## 2. Page-by-page changes

**Header / Footer**
- The navbar label now reads "NUVOSID Technology".
- The footer's Services links now point to the new service pages.
- Email links are now `mailto:`.
- Social icons are hidden until official profiles exist (add them in `src/data/site.js`).
- The motto is labelled as such.

**Home**
- New hero copy that names both verticals and Udaipur.
- Removed all hero stats.
- The showcase keeps only the Web and Cloud tabs (Mobile and AI removed).
- Brand statement now uses the motto.
- New **"Two ways we help your business grow"** section with both verticals and their pricing.
- Rebuilt service explorer with 8 tabs, including Social Media & Digital Marketing and Complete Branding. It shows business value and pricing instead of fake metrics.
- Rewrote Why Choose Us without making claims.
- Added a new Experience section.
- Kept Process (wording softened) and Team.
- Hid Testimonials and Gallery.

**About**
- New hero and company description.
- "Who we work with" now covers local businesses, growing brands and institutes.
- "What we offer" chips replace the industries list.
- Kept Team (no hiring CTA) and removed Testimonials.

**Services (`/services`)**
- An overview of the two verticals plus the service explorer.

**Software Development (`/services/software-development`, new)**
- All 13 services, each with a description and its business value.
- Pricing note: "custom quote, no fixed prices".
- Tech stack, Process and CTA sections.

**Social Media & Digital Marketing (`/services/social-media-marketing`, new)**
- The ₹50,000/month package with its 10 deliverables.
- A "Good to know" box: ad budgets are paid separately, camera shoots are Udaipur only, and no guaranteed results.
- A **Complete Branding** section: ₹70,000 one-time, then ₹50,000/month, with the two fees shown separately and the scope agreed per client.

**Our Work**
- The concept projects are replaced by the six items from the experience list you gave me.
- No results, statistics or links.

**Careers**
- Shows only: "Careers at NUVOSID Technology. We are not currently hiring. Please check back later for future career opportunities."
- Removed the job list, hiring steps, CV button, application form, `/api/careers` endpoint and résumé email code.

**Contact**
- Heading "Tell Us What You Need." with your supporting text.
- Shows Email (mailto), Phone, Website and Location.
- The form has 7 required fields (Full Name, Email Address, Phone Number, Company Name, Service Required, Estimated Budget, Project Description).
- The 7 service options are the ones you specified.
- Budget is a free-text field.
- Validation runs in both the browser and the server.
- No promised response time.

**Privacy Policy / Terms & Conditions**
- New draft wording based on how the site actually works. Terms include your pricing and marketing conditions.
- The "Template copy" banner is gone.
- **The draft is shown only in `npm run dev`.** Production shows a short holding notice until you set `LEGAL_REVIEWED = true` in `src/data/legal.js`.

**SEO / technical**
- New default title: "NUVOSID Technology — Software Development & Digital Marketing in Udaipur".
- Unique title, description and canonical URL on every page.
- Local keywords included.
- `og:locale` set to en_IN.
- New 1200×630 share image.
- ProfessionalService structured data (JSON-LD).
- `robots.txt` added; sitemap updated with the new pages.

## 3. Needs your confirmation

1. **Team section.** Kept as-is, because these are the 7 members you supplied from nuvosid.com plus Tanishq. Confirm they should appear on the Technology site, or ask me to hide the section.
2. **Experience list** (`src/data/experience.js`). Confirm each item and its one-line description. Tell me if any project links can be published (e.g. academy.nuvosid.com).
3. **Phone numbers and full office address.** The brief listed only email, website and "Udaipur", but I kept the phones and address you gave earlier. Say if they should be removed.
4. **Footer newsletter ("Intelligence Dispatch").** It still collects emails. Keep it only if you plan to send updates.
5. **Pricing.** Are ₹50,000 and ₹70,000 inclusive or exclusive of GST?
6. **Legal.** See the checklist at the top of `src/data/legal.js`:
   - registered entity name, plus GSTIN if any
   - governing law and jurisdiction
   - compliance with the DPDP Act 2023 (India's Digital Personal Data Protection Act)
   - data retention periods
   - payment, cancellation and refund terms
   - ownership of deliverables
   - effective date

   These need lawyer review before the drafts are switched on.
7. **Logo.** The ® was removed from the two website logo files. The unused source files (`Logo.png`, `logo-original.png`, `logo-full-*`, `logo-wordmark-*`) were not changed.
8. **Stock photos.** Page banners and service images are still stock photos used as illustrations. Replace them with real photos when available.
9. **Social profiles.** Send me the official URLs when the accounts are created.

## 4. Testing

- `npm run lint`: passed.
- `npm run build`: passed. All 18 routes, including 2 new pages, robots.txt, sitemap.xml and opengraph-image.
- Production build tested in Chrome on 10 pages × desktop (1440), tablet (820) and mobile (390):
  - no console errors
  - no horizontal overflow
  - exactly one `h1` per page
  - every image has alt text
  - no "NUVOSID TECH", "®", "Template copy", placeholder names, "one business day" or Gmail URLs
  - all internal links return 200
- Contact form:
  - empty submit shows an error for each required field
  - `?service=` pre-selects the right option
  - the server rejects invalid data with 422
  - A real successful submission was **not** sent, to avoid emailing your inbox. Test one yourself before deploying.
- Your dev server on :3001 served a stale /about (a hydration warning). The production build is correct. Restart `npm run dev` to clear it.
