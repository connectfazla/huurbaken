<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/huurbaken-logo-reversed.svg">
    <img src="public/brand/huurbaken-logo.svg" alt="Huurbaken" width="300">
  </picture>
</p>

# Huurbaken

A bilingual (Dutch / English) lead-generation website for Huurbaken, a fictional Düsseldorf company that buys rented homes and apartment buildings directly from their owners in Germany and the Netherlands. The tenants stay.

Built in 24 hours for the Marstark build challenge. All company details, figures and contact data are test data.

**Live site:** [huurbaken-two.vercel.app](https://huurbaken-two.vercel.app) · **Brand sheet:** [/en/bi](https://huurbaken-two.vercel.app/en/bi)

![Huurbaken home page](docs/home.jpg)

## The brief, in one sentence

Get owners of rented property to leave their address and phone number so Huurbaken can call them. Every page is built around that one action.

## Highlights

- **Photo-led hero with WebGL.** A three.js shader adds mouse parallax, a soft ripple and a scroll zoom to the hero photo. It only runs on desktop with a fine pointer and motion allowed; everyone else gets the plain, fast image.
- **Four-step offer form with early capture.** Step 1 asks for address, phone and consent and is saved right away as a `partial` lead, so the team can call owners who stop halfway. The final step completes the same record.
- **Same validation on both sides.** One function in `src/lib/lead.ts` checks the form in the browser and again in the API, including Dutch (`1234 AB`) and German (`40210`) postcodes.
- **Real bilingual routing.** Localized URLs per language (`/nl/werkwijze` ↔ `/en/how-it-works`), a language switch that keeps you on the same page, and `/` redirecting by browser language.
- **Scroll motion with restraint.** GSAP ScrollTrigger for reveals, parallax, counters and the pinned "How it works" timeline; Motion for entrance animations. Everything respects `prefers-reduced-motion` and the content is fully visible without JavaScript.
- **SEO built in.** Canonical and `hreflang` tags on every page, `sitemap.xml` with language alternates, `robots.txt`, schema.org JSON-LD (Organization, WebSite, FAQPage) and descriptive alt text on every photo in both languages.
- **Accessible by default.** WCAG 2.2 AA contrast, native form controls, visible focus, a skip link, `details` for the FAQ and the Popover API for the mobile menu.

![Offer form with progress and side panel](docs/offer.jpg)

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React 19, server components) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 plus hand-written CSS with design tokens |
| Motion | GSAP + ScrollTrigger, Motion, three.js (hero shader) |
| Data | Supabase (Postgres) via its REST API, server-side only |
| Hosting | Vercel |

No UI kit, form library or i18n library: the site needed none of them.

## Project structure

```
src/
  app/
    [lang]/              Home, inner pages ([slug]) and brand sheet (bi), per language
    api/leads/route.ts   Lead endpoint: validate, then upsert into Supabase
    sitemap.ts           sitemap.xml with hreflang alternates
    robots.ts            robots.txt
  components/            Header/footer, hero, sections, offer form, motion, JSON-LD
  content/               Typed dictionaries: en.ts, nl.ts (nl is checked against en)
  lib/                   i18n slug map, lead validation (+ test), page metadata, map data
  proxy.ts               Redirects / to /nl or /en by browser language
supabase/schema.sql      Leads table, row level security on
public/brand/            Logo files
public/photos/           Photos (WebP) and credits
```

## Pages

| Dutch | English | |
| --- | --- | --- |
| `/nl` | `/en` | Home |
| `/nl/werkwijze` | `/en/how-it-works` | Process, guarantees, Huurbaken vs. an estate agent |
| `/nl/wat-wij-kopen` | `/en/what-we-buy` | Property types and regions |
| `/nl/over-ons` | `/en/about` | Company story and facts |
| `/nl/vragen` | `/en/faq` | Questions for owners |
| `/nl/aanbieden` | `/en/get-an-offer` | The offer form |
| `/nl/privacy` | `/en/privacy` | Privacy statement |
| `/nl/bi` | `/en/bi` | Brand sheet (not indexed) |

## How leads work

1. The hero form on the home page asks for country, postcode and house number, then opens the full offer form with those filled in. It is a plain GET form, so it works without JavaScript.
2. The offer form asks one topic per step: address and phone, property, rental, name and email. Each step validates before moving on.
3. After step 1 the browser sends a `partial` lead with a generated id. The final submit sends the same id with `stage: complete`, and the API upserts, so one owner is always one row.
4. `POST /api/leads` validates again on the server and writes with the Supabase service role key. Row level security is on with no policies, so the table can't be read or written from the browser.
5. A hidden honeypot field filters out most bots without a captcha.

**Demo mode.** Without Supabase variables the API still validates every request and the visitor sees the normal thank-you screen, but nothing is stored. The live demo runs this way.

## Brand

**Idea.** Calm and photo-led. Owners selling a rented home are mostly 45+ and want to see buildings like their own, not abstract graphics. The site is built around real Dutch and German streets, rounded photo cards, one deep green band and plenty of white space.

**Name.** *Huur* is Dutch for rent; a *baken* is a beacon, the fixed mark a ship steers by. The logo is a gable (the rented building) holding a lit bell button (the beacon).

Layout patterns were researched on Mobbin (Zillow, Klook, Calendly, GetYourGuide and others); notes are in `.impeccable/research/`.

### Colours

| Name | Hex | Role |
| --- | --- | --- |
| Canal green | `#173A2E` | Brand colour: logo, process band, dark buttons |
| Brick orange | `#B8531A` | Reserved for the one action, "Get an offer" (4.9:1 with white) |
| Bell amber | `#E0892B` | Only the light in the logo |
| Ink | `#14201B` | Text |
| Muted | `#56615B` | Secondary text (6.4:1 on white) |
| Mint | `#E7EEE9` | Icon wells, selected states |
| Paper | `#F4F6F3` | Fields and quiet surfaces |
| Line | `#DFE5E0` | Borders and dividers |

### Typography

| Font | Use |
| --- | --- |
| Inter | Headings |
| Jost | Numbers and the wordmark (a geometric sans in the Futura tradition, born in 1920s Germany) |
| Hanken Grotesk | Body text and form fields |

All three are self-hosted at build time through `next/font`.

### Logo files

| Preview | File | Use |
| --- | --- | --- |
| <img src="public/brand/huurbaken-logo.svg" alt="" width="160"> | [`huurbaken-logo.svg`](public/brand/huurbaken-logo.svg) | Full logo on light backgrounds |
| <img src="public/brand/huurbaken-logo-reversed.svg" alt="" width="160"> | [`huurbaken-logo-reversed.svg`](public/brand/huurbaken-logo-reversed.svg) | Full logo on dark backgrounds |
| <img src="public/brand/huurbaken-mark.svg" alt="" width="48"> | [`huurbaken-mark.svg`](public/brand/huurbaken-mark.svg) | Icon (mark only); also the SVG favicon, [`src/app/icon.svg`](src/app/icon.svg) |
| <img src="public/brand/huurbaken-mark-512.png" alt="" width="48"> | [`huurbaken-mark-512.png`](public/brand/huurbaken-mark-512.png) | Icon as PNG, 512 px |
| <img src="public/brand/favicon.ico" alt="" width="32"> | [`favicon.ico`](public/brand/favicon.ico) | Favicon, 16 to 256 px ([`src/app/favicon.ico`](src/app/favicon.ico)) |
| <img src="src/app/apple-icon.png" alt="" width="48"> | [`apple-icon.png`](src/app/apple-icon.png) | iOS home screen icon, 180 px |

All of them can also be downloaded from the brand sheet at [/en/bi](https://huurbaken-two.vercel.app/en/bi).

## Decisions

- **German company, Dutch site.** The brief calls Huurbaken German but asks for Dutch and English. The site resolves this as a Düsseldorf company buying across Germany and the Netherlands, with Germany listed first.
- **Honest proof.** The company is fictional, so the stats are marked as sample figures and there are no fake reviews. The real trust argument is the law: *koop breekt geen huur* (art. 7:226 BW) and *Kauf bricht nicht Miete* (§ 566 BGB).
- **Calling over email.** Phone is required in step 1 because the next step is always a call, and it lets the team follow up on half-finished forms. Consent is asked at the same moment.
- **Fewer dependencies.** Two typed dictionaries instead of an i18n library; native radios, `details` and the Popover API instead of a component kit.
- **Photos.** Free Unsplash photos converted to WebP; credits in [`public/photos/CREDITS.md`](public/photos/CREDITS.md).

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: add Supabase values to store leads
npm run dev
npm test                     # lead validation checks
```

To store leads, run [`supabase/schema.sql`](supabase/schema.sql) once in the Supabase SQL editor and set:

| Variable | |
| --- | --- |
| `SUPABASE_URL` | Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server only) |
| `NEXT_PUBLIC_SITE_URL` | Public URL for canonical, sitemap and JSON-LD links (defaults to the Vercel production domain) |
