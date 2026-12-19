# AnuLM landing site (Next.js)

Hindi-first landing site for the AnuLM study app (free, offline, own-book tutor अनु), mobile-first, with multi-tenant pages.

## Run
    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Pages
- `/` main landing: hero, how it works, features, privacy, AnuLM model (v16 numbers) with a small developer/SDK section, open source, contact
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
All text and numbers are in `lib/content.js` (Hindi first, short English line). Numbers are v16 measurements; update with each model release. Sections: how, features, privacy, model, community.

## Open items
- Contact button has no address yet.
- Licence for code/data not chosen; community channel not created.
- iOS/web app not claimed on the page (Android first).
- Not deployed anywhere. The app is in testing, so the page says "coming soon" and offers no download.

## Preview
`bun scripts/preview/build.mjs <outdir>` (from the project folder) renders the same components to static, JS-free HTML pages with a tiny React shim, so it needs no `npm install`. Add `--single` for one self-contained `index.html` (privacy and terms open in place).
