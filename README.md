# AnuLM landing site (Next.js)

Bilingual (English + Hindi) landing site for AnuLM, mobile-first, with multi-tenant pages.

## Run
    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Pages
- `/` main landing: hero, numbers (v16), study app, privacy, business pilot, open source, contact
- `/t/<slug>` tenant page (school, NGO, company), from `data/tenants.json`
- `/privacy`, `/terms` DRAFTS for review, not legal advice

## Multi-tenant
- Add a tenant: add an object to `data/tenants.json` (slug, kind, name, nameHi, hero/accent colours, headline, features, sections). Read on every request, no rebuild.
- `TENANTS_FILE=/path/tenants.json` to load tenants from elsewhere.
- Subdomains: set `ROOT_DOMAIN=anulm.example`; then `school1.anulm.example` is served from `/t/school1` (see `proxy.js`).
- The three tenants shipped are samples (`"sample": true` shows a banner).

## Web notifications
`components/NotifyButton.jsx` + `public/sw.js`: the browser remembers the opt-in and shows a local notification when a newer model version is listed than the one it last saw. Real push to closed browsers needs a push server later.

## Content
All text and numbers are in `lib/content.js`. Numbers are v16 measurements; update with each model release.

## Open items
- Contact button has no address yet.
- Licence for code/data not chosen; community channel not created.
- iOS/web app not claimed on the page (Android first).
- Not deployed anywhere.

## Preview
`node scripts/make-preview.mjs <outdir>` (site running on port 3123) writes static, JS-free copies of the pages.
