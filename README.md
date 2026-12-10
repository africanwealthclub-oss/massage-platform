# Asomdwoe — Massage Platform Demo

A mobile-first demo website connecting customers with verified massage
therapists in Accra, Ghana.

- **Brand:** Asomdwoe (Twi for "peace") — deep forest green `#234B3F`, warm
  cream `#F7F3EC`, soft gold `#C9A96A`.
- **Tagline:** "Find your calm. Book a verified therapist."
- **Stack:** Next.js 16 (App Router) + TypeScript + plain CSS. No Tailwind,
  no stock photos, no binary assets.

## Pages

- `/` — Home: search by area / service / arrangement / gender, sample provider cards, services guide preview, How it works (both journeys), Trust & Safety, FAQ preview
- `/providers` — Provider list with the same filters (supports `?service=`)
- `/providers/[id]` — Provider detail, three verification badges, services with GHS prices, empty-state reviews, Report & Block
- `/services` — Services guide (Relaxation / Recovery) with sample price ranges
- `/how-it-works` — Customer journey and provider journey in full
- `/faq` — Frequently asked questions
- `/signup` — Customer account creation (free, phone hidden)
- `/account` — Customer account: profile, saved providers, past requests, blocked providers, notifications
- `/request` — Private contact request flow (phone numbers never shown)
- `/messages` — Secure in-app messaging (numbers hidden, sample threads)
- `/register` — Provider registration demo flow (details → phone → ID → $10/month demo payment → create profile)
- `/safety` — Trust & Safety centre
- `/safety-rules` — Safety rules, code of conduct, suspicious-account detection
- `/terms` — Terms
- `/admin` — Admin dashboard demo (see `SIGNIN.md` for the demo login): overview, verifications, providers, users, subscriptions + payments view, requests, reports moderation queue, flagged accounts, reviews, featured (coming later)

## PWA

The site ships a web app manifest (`/manifest.webmanifest`), an app icon (`/icon.svg`)
and a minimal service worker (`/sw.js`), with an install banner when the browser offers
installation.

## Pictures & modern app UI

Provider avatars stay as initials monograms — no real people's photos. Photos across
the site are tasteful stock-style Unsplash images (spa still life, calm rooms, empty
pool settings, close-ups of hands at work with no face visible), each checked to return
200 and visually checked. Every photo is a SAMPLE placeholder, labelled "Sample photo"
on cards and banners; provider cover photos show the kind of session, never a real
named person, and are replaced with real provider photos at launch. The UI is app-like:
a stories-style highlights row on Home, feed-style provider cards with cover photo,
a mobile bottom tab bar, and social-profile provider pages (banner, avatar, stats row,
photo grid, services list) with a save/favourite button (demo, browser localStorage).
Ratings are honestly shown as "No ratings yet" — no ratings are invented.

## Honesty rules

All providers, prices and content are SAMPLES and marked as such. No reviews
are invented — the reviews section is an empty state. No statistics are
invented. Massage payments are arranged directly between customer and
provider, never on the platform. Providers pay $10/month for a verified
profile (mentioned only on provider/admin pages).

## Run it

```bash
npm install
npm run dev
npm run build
npm start
```

See `BRANDING_PLAN.md` for the naming and branding research behind this demo.
