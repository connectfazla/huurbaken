# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + Tailwind CSS, deployed on Vercel, public GitHub repo. Lead form posts to a Next.js route handler that validates server-side and inserts into a Supabase `leads` table.

## Users

Owners of rented residential property (private landlords with one to a few rented homes, small portfolio owners, heirs who inherited a tenanted house, owners of small apartment buildings). They want to sell but the property has sitting tenants, which makes a normal market sale slow or impossible. Their job on the site: understand whether Huurbaken would buy their property, trust that the process is safe for them and their tenants, and leave their details.

## Product Purpose

Huurbaken (fictional) buys rented homes and buildings directly from owners, with the tenants staying in place. The website exists for one outcome: property owners leave their contact and property details so Huurbaken can contact them. Success = a completed lead form.

## Positioning

Direct buyer of tenanted property: no estate agent, no vacating the tenants, no viewings by strangers. Tenancy agreements are taken over as they are.

## Operating Context

- Company is German (HQ Düsseldorf, inferred to resolve the brief's language requirement) and buys in the Netherlands and western Germany.
- Site languages: Dutch (default) and English, with a working switch on every page. Test data only.
- This is a 24-hour build challenge for a job application at Marstark; the brief is the client.

## Capabilities and Constraints

- Must be fully responsive (phone, tablet, desktop), live over HTTPS, with a Git repo.
- Must not copy any existing website, company name, logo or copy.
- Logo (SVG + favicon), colours and fonts are created as part of this work and listed in README.
- Open decisions: none on product scope; offer amounts and buying criteria on the site are illustrative test content.

## Brand Commitments

Name: Huurbaken. ("huur" = rent, "baken" = beacon/landmark in Dutch.) No other brand assets exist.

## Evidence on Hand

None. The company is fictional: no real testimonials, transaction counts, press, or reviews exist and none may be invented as real. Any process numbers (e.g. response time) are stated as commitments, not track record.

## Product Principles

1. The owner's worry is the tenant and the risk; address both before asking for anything.
2. One clear action everywhere: leave your details.
3. Plain, calm language. No pressure, no fake urgency.
4. Both languages are first-class; neither reads as a translation.

## Accessibility & Inclusion

WCAG 2.2 AA. Audience skews older (45+ owners, heirs); readable type sizes and clear form labels/errors matter.
