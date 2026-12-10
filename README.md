# Asomdwoe — Massage Platform Demo

A mobile-first demo website connecting customers with verified massage
therapists in Accra, Ghana.

- **Brand:** Asomdwoe (Twi for "peace") — deep forest green `#234B3F`, warm
  cream `#F7F3EC`, soft gold `#C9A96A`.
- **Tagline:** "Find your calm. Book a verified therapist."
- **Stack:** Next.js 16 (App Router) + TypeScript + plain CSS. No Tailwind,
  no stock photos, no binary assets.

## Pages

- `/` — Home: search by area / service / gender, sample provider cards,
  How it works, Trust & Safety
- `/providers` — Provider list with the same filters
- `/providers/[id]` — Provider detail, services with GHS prices, empty-state reviews
- `/register` — Provider registration demo flow (details → phone → ID)
- `/account` — Customer account: profile, saved providers, past requests, notifications
- `/request` — Private contact request flow (phone numbers never shown)
- `/safety` — Safety & Terms
- `/admin` — Admin dashboard demo (see `SIGNIN.md` for the demo login)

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
