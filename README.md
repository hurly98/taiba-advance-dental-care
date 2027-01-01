# Taiba Advanced Dental Care — Clinic Website

A complete, responsive, heavily animated website for **Taiba Advanced Dental Care**, Humayun Nagar, Hyderabad — led by **Dr. Habeebuddin Basheer** (B.D.S, P.C.A.D · 27 years of experience).

**Imported from the clinic's flyers:** tagline *"Good Teeth Promise… Good Health…"*, Free Dental Check-up + 50% off all treatments offer, timings 11 AM – 2 PM & 5 PM – 10 PM (Sunday by appointment), address Skill Estate 'A' Block, Parking Area 503, Jahara Mashid Road, Beside Qamar Function Hall, Humayun Nagar, Hyderabad, and phone +91 78933 96022.

## Treatments shown (exactly as listed)
1. Complete Dental Treatments
2. Scaling
3. Root Canal Treatment
4. FPD (Fixed Partial Dentures / bridges)
5. Implants
6. Extraction
7. Smile Design
8. Full Mouth Implants
9. Orthodontics Treatment
10. Filling
11. Ceramic Cap
12. **At-Home Check-ups** — doorstep dental check-ups (plus online consultations)

## Pages (hash-routed)
- **Home** (`#/`) — animated hero, stats, featured treatments, at-home check-up feature section, smile design preview slider, why-us, online consult banner, 4-step journey, doctor profile, treatments carousel, FAQ
- **Treatments** (`#/services`) — all treatments with category filters and detail modals that pre-fill the appointment form
- **Online Consult** (`#/consulting`) — video consult overview, 4 consult formats (incl. at-home check-up request), 3-question self-check quiz, FAQ
- **Appointment** (`#/appointment`) — 4-step booking wizard with **three visit types: In-Clinic / At-Home Check-up / Online Consult**, real clinic timings (11–2 & 5–10, Sundays by appointment), validation, confirmation ticket, `.ics` download, saved "My Appointments" drawer
- **About** (`#/about`) — clinic story, doctor profile, contact form

## Global features
Preloader, scroll progress, page-transition curtain, scroll reveals, animated counters, parallax, marquee, magnetic buttons, floating booking dock, care chat with quick replies, mobile menu, reduced-motion support.

## Files
- `index.html` — markup & SVG icon sprite
- `styles.css` — design system, layout, animations, responsive rules
- `app.js` — content data, routing, booking logic, chat, quiz, interactivity
- `assets/` — **real clinic photos & doctor portrait** (from `uploads/`, converted to fast-loading JPG):
  - `doctor.jpg` — Dr. Habeeb Uddin Basgeer (hero, doctor profiles, video-consult cards)
  - `clinic-interior.jpg` — treatment room (Home "Why Us")
  - `clinic-room-1.jpg` / `clinic-room-2.jpg` — operatory chairs (Treatments banner / About)
  - `clinic-consult.jpg` — consultation desk (About)
  - `home-visit.jpg` — illustrative at-home check-up scene; `hero-smile.jpg` — illustrative smile-design slider

## Before going live — replace placeholders
- Phone: `+91 98765 43210`
- Email: `care@taibaadvancecare.com`
- Address: currently "Hyderabad, Telangana" (full address shared on confirmation)
- Doctor qualifications/degrees for Dr. Habeeb Uddin Basgeer (BDS/MDS etc.) — add to Home & About sections
- Generated images can be swapped for real clinic/doctor photos of the same filenames

Appointments save locally in the visitor's browser (`localStorage`). To receive real bookings, connect the submit handler in `initBookingForm()` in `app.js` to a backend, WhatsApp, or email service.


---

## SEO checklist (built in)

- ✅ Optimised title & meta description with local keywords (Humayun Nagar, Hyderabad)
- ✅ Canonical URL, robots meta, geo meta tags
- ✅ Open Graph + Twitter Card (rich preview banner: assets/og-banner.jpg)
- ✅ JSON-LD structured data: Dentist (LocalBusiness) + Person (doctor) + WebSite + FAQPage
- ✅ sitemap.xml + robots.txt (sitemap referenced)
- ✅ Favicon (SVG) + apple-touch-icon + PWA manifest + theme colour
- ✅ Hero image preloaded with fetchpriority=high (fast LCP); lazy loading + width/height on all other images (no layout shift)

## Google Search Console (2 minutes, do once)

1. Open https://search.google.com/search-console → sign in with any Google account
2. Choose **URL prefix** → enter https://www.taibaadvancedentalcare.online
3. Pick **HTML tag** verification → copy the `content="xxxx"` code from the meta tag they show
4. Send that code to your web assistant (it will be added to the site `<head>`, then click Verify)
5. After verifying: **Sitemaps → add** `sitemap.xml` → Submit
6. (Optional) Do the same on Bing Webmaster Tools with the URL Import option

## Google Business Profile — the #1 local SEO step

Create/claim the clinic at https://business.google.com — same name, address and phone as on
the website (NAP consistency). Add the website link, photos, timings, and ask happy patients
for reviews. This is what shows the clinic on Google Maps and "dentist near me" searches.
