# Huurbaken

Website for Huurbaken, a fictional German company that buys rented homes and apartment buildings directly from their owners, with the tenants staying in place. The site has one job: get property owners to leave their details so Huurbaken can call them.

Built for the Marstark 24-hour build challenge. All company details are test data.

- Live: _added at deploy_
- Languages: Dutch (default) and English, switchable on every page; the switch keeps you on the same page
- Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS 4 + plain CSS, Supabase (Postgres) for leads, hosted on Vercel

## Brand

### Idea

Calm and photo-led. Owners selling a rented home are mostly 45+ and want to see the kind of building they own, not abstract graphics. So the site is built around real Dutch and German streets: a full-width photo hero with the address form on top of it, rounded photo cards for the property types, and one deep green band for the process. White space does the rest.

The name: *huur* is Dutch for rent, and a *baken* is a beacon, the fixed mark a ship steers by. The logo is a gable (the rented building) holding a lit bell button (the beacon): the doorbell is how every buyer, tenant and owner first reaches a rented home.

Layout patterns were taken from real products on Mobbin (Zillow, Klook, Calendly, GetYourGuide, Superpower and others); the references are in `.impeccable/research/`.

### Logo files

| File | Use |
| --- | --- |
| [`public/brand/huurbaken-logo.svg`](public/brand/huurbaken-logo.svg) | Full logo, on light backgrounds (wordmark outlined, no font needed) |
| [`public/brand/huurbaken-logo-reversed.svg`](public/brand/huurbaken-logo-reversed.svg) | Full logo, on dark backgrounds |
| [`public/brand/huurbaken-mark.svg`](public/brand/huurbaken-mark.svg) | Mark only, also the SVG favicon (`src/app/icon.svg`) |
| [`public/brand/favicon.ico`](public/brand/favicon.ico) | Favicon, 16/32/48/256 px (`src/app/favicon.ico`) |
| [`public/brand/huurbaken-mark-512.png`](public/brand/huurbaken-mark-512.png) | Mark as PNG, 512 px |
| `src/app/apple-icon.png` | iOS home screen icon, 180 px |

### Colours

| Name | Hex | Role |
| --- | --- | --- |
| White | `#FFFFFF` | Page background, cards |
| Paper | `#F4F6F3` | Fields, FAQ rows, footer, quiet surfaces |
| Line | `#DFE5E0` | Borders and dividers |
| Ink | `#14201B` | Text |
| Muted | `#56615B` | Secondary text (6.4:1 on white) |
| Canal green | `#173A2E` | Brand colour: logo, process band, dark buttons, selected states |
| Green tint | `#B9D3C6` | Text on green (7.8:1) |
| Mint | `#E7EEE9` | Icon wells, selected tiles, logo ring |
| Brick orange | `#B8531A` | Reserved for the one action (get an offer). White text on it is 4.9:1 |
| Bell amber | `#E0892B` | Only the light in the logo |
| Error red | `#B3261E` | Form errors |

All text meets WCAG 2.2 AA contrast.

### Fonts

- **Inter** (Google Fonts, OFL) is used for headings.
- **Jost** (Google Fonts, OFL) is used for display numbers and the wordmark. A geometric sans in the Futura tradition, which came out of Germany in the 1920s.
- **Hanken Grotesk** (Google Fonts, OFL): body text and form fields.

All three are self-hosted at build time through `next/font`.

## Pages

| NL | EN |
| --- | --- |
| `/nl` | `/en` |
| `/nl/werkwijze` | `/en/how-it-works` |
| `/nl/wat-wij-kopen` | `/en/what-we-buy` |
| `/nl/over-ons` | `/en/about` |
| `/nl/vragen` | `/en/faq` |
| `/nl/aanbieden` (lead form) | `/en/get-an-offer` (lead form) |
| `/nl/privacy` | `/en/privacy` |

`/` redirects to `/nl` or `/en` based on the browser's language (German browsers get English). Every page sets `hreflang` alternates and a canonical URL.

## How leads work

1. The form bar on the home page hero asks for country, postcode and house number and opens the full form with those filled in. It's a plain GET form, so it works without JavaScript.
2. The offer form asks one topic per step (address and phone, property, rental, name and email) with a progress bar and a side panel. Each step validates before moving on, and the server checks everything again with the same function (`src/lib/lead.ts`), including Dutch (`1234 AB`) and German (`40210`) postcode formats.
3. Step 1 (address, phone, consent) is saved right away as a `partial` lead, so the team can call owners who stop halfway. The final submit completes the same row (`stage = complete`).
4. `POST /api/leads` upserts the lead into the Supabase `leads` table with the service role key. Row level security is on with no policies, so the table can't be read or written from the browser.
5. **Demo mode:** without the Supabase variables, the API still validates the input and the visitor sees the normal thank-you, but nothing is stored. The live demo runs this way.
6. A hidden honeypot field drops most bots without a captcha.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the Supabase values
npm run dev
npm test                     # lead validation checks
```

Create the table once by running [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL editor.

| Variable | |
| --- | --- |
| `SUPABASE_URL` | Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key, server only |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical and hreflang links |

## Decisions

- **German company, Dutch site.** The brief calls Huurbaken German but asks for Dutch and English. The site resolves it as a Düsseldorf company buying in the Netherlands and the Dutch/German border states (North Rhine-Westphalia, Lower Saxony).
- **Proof marked as test data.** The company is fictional. The stats row uses sample figures and says so right under it. There are no fake testimonials or reviews. The real trust argument is the law: *koop breekt geen huur* (art. 7:226 BW) and *Kauf bricht nicht Miete* (§ 566 BGB).
- **Photos.** Free Unsplash photos, converted to WebP; credits in [`public/photos/CREDITS.md`](public/photos/CREDITS.md).
- **No i18n library.** Two typed dictionaries (`src/content/nl.ts` is checked against the English type, so a missing key fails the build) and a slug map in `src/lib/i18n.ts`.
- **No form or UI libraries.** Native radios, `details` for the FAQ, the Popover API for the mobile menu.
