import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getDict } from "@/content";
import { LogoMark } from "@/components/Logo";
import { ScrollFx } from "@/components/ScrollFx";

// One-screen-per-idea brand sheet: name, logo, colour, type, in use. Not linked in the nav.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  title: "Brand identity | Huurbaken",
  robots: { index: false },
  alternates: { languages: { nl: "/nl/bi", en: "/en/bi" } },
};

const copy = {
  en: {
    eyebrow: "Brand identity",
    h1a: "A beacon for",
    h1b: "rented homes.",
    lead: "Huur is Dutch for rent. A baken is a beacon, the fixed mark you steer by. The mark is a gable holding a lit doorbell, the first thing anyone touches at a rented home.",
    logo: "Logo",
    tiles: ["Primary", "Reversed", "Mark", "Favicon"],
    colour: "Colour",
    colourNote: "Green carries the brand, orange is kept for the one action on a page.",
    type: "Type",
    heading: "Headings",
    display: "Numbers and the wordmark",
    body: "Body text, forms and buttons",
    sampleH: "Sell your rented home.",
    sampleP: "We buy tenanted homes and apartment buildings directly from the owner. Every rental contract stays as it is.",
    inUse: "In use",
    pill: "Direct buyer in Germany and the Netherlands",
    cta: "Get an offer",
    call: "Call us",
    more: "Read more",
  },
  nl: {
    eyebrow: "Merkidentiteit",
    h1a: "Een baken voor",
    h1b: "verhuurde woningen.",
    lead: "Huur spreekt voor zich. Een baken is het vaste punt waarop je koers zet. Het beeldmerk is een gevel met een brandende deurbel: het eerste dat iedereen aanraakt bij een verhuurde woning.",
    logo: "Logo",
    tiles: ["Primair", "Negatief", "Beeldmerk", "Favicon"],
    colour: "Kleur",
    colourNote: "Groen draagt het merk, oranje is alleen voor de ene actie op een pagina.",
    type: "Typografie",
    heading: "Koppen",
    display: "Cijfers en het woordmerk",
    body: "Lopende tekst, formulieren en knoppen",
    sampleH: "Verkoop uw verhuurde woning.",
    sampleP: "Wij kopen verhuurde woningen en appartementengebouwen direct van de eigenaar. Elk huurcontract blijft zoals het is.",
    inUse: "In gebruik",
    pill: "Directe koper in Duitsland en Nederland",
    cta: "Bod aanvragen",
    call: "Bel ons",
    more: "Lees meer",
  },
} satisfies Record<Locale, unknown>;

const colours = [
  { name: "Canal green", hex: "#173A2E", role: { en: "Brand", nl: "Merk" }, dark: true, big: true },
  { name: "Brick orange", hex: "#B8531A", role: { en: "Action", nl: "Actie" }, dark: true, big: true },
  { name: "Bell amber", hex: "#E0892B", role: { en: "Logo light only", nl: "Alleen het licht in het logo" }, dark: true },
  { name: "Green tint", hex: "#B9D3C6", role: { en: "Text on green", nl: "Tekst op groen" } },
  { name: "Mint", hex: "#E7EEE9", role: { en: "Icon wells, selected", nl: "Iconen, geselecteerd" } },
  { name: "Paper", hex: "#F4F6F3", role: { en: "Quiet surfaces", nl: "Rustige vlakken" } },
  { name: "Ink", hex: "#14201B", role: { en: "Text", nl: "Tekst" }, dark: true },
  { name: "Muted", hex: "#56615B", role: { en: "Secondary text", nl: "Secundaire tekst" }, dark: true },
];

export default async function BrandPage({ params }: PageProps<"/[lang]/bi">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = copy[lang];
  return (
    <>
      <header className="wrap bi-hero">
        <div className="bi-hero-card">
          <LogoMark size={88} className="bi-hero-mark" />
          <p className="hero-eyebrow">{c.eyebrow}</p>
          <h1>
            {c.h1a} <span className="steps-accent">{c.h1b}</span>
          </h1>
          <p className="bi-lead">{c.lead}</p>
        </div>
      </header>

      <section className="wrap bi-sec" aria-labelledby="bi-logo">
        <h2 id="bi-logo" className="bi-h">{c.logo}</h2>
        <div className="bi-logos" data-reveal-stagger>
          <a href="/brand/huurbaken-logo.svg" download className="bi-tile bi-tile-wide">
            <Image src="/brand/huurbaken-logo.svg" alt="Huurbaken logo" width={266} height={48} />
            <span>{c.tiles[0]} · SVG</span>
          </a>
          <a href="/brand/huurbaken-logo-reversed.svg" download className="bi-tile bi-tile-wide is-green">
            <Image src="/brand/huurbaken-logo-reversed.svg" alt="Huurbaken logo, reversed" width={266} height={48} />
            <span>{c.tiles[1]} · SVG</span>
          </a>
          {/* two formats each, so the tile is a div with a download link per format */}
          <div className="bi-tile is-mint">
            <LogoMark size={96} />
            <span>
              {c.tiles[2]} · <a href="/brand/huurbaken-mark.svg" download>SVG</a> · <a href="/brand/huurbaken-mark-512.png" download>PNG</a>
            </span>
          </div>
          <div className="bi-tile">
            <span className="bi-favs" aria-hidden="true">
              <LogoMark size={48} />
              <LogoMark size={32} />
              <LogoMark size={16} />
            </span>
            <span>
              {c.tiles[3]} · <a href="/brand/huurbaken-mark.svg" download="favicon.svg">SVG</a> · <a href="/brand/favicon.ico" download>ICO</a>
            </span>
          </div>
        </div>
      </section>

      <section className="wrap bi-sec" aria-labelledby="bi-colour">
        <div className="bi-head">
          <h2 id="bi-colour" className="bi-h">{c.colour}</h2>
          <p>{c.colourNote}</p>
        </div>
        <ul className="bi-swatches" data-reveal-stagger>
          {colours.map((s) => (
            <li
              key={s.hex}
              className={`${s.big ? "is-big" : ""}${s.dark ? " is-dark" : ""}`}
              style={{ background: s.hex }}
            >
              <b>{s.name}</b>
              <span>{s.role[lang]}</span>
              <code>{s.hex}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap bi-sec" aria-labelledby="bi-type">
        <h2 id="bi-type" className="bi-h">{c.type}</h2>
        <div className="bi-type" data-reveal-stagger>
          <div className="bi-font">
            <span className="bi-aa" style={{ fontFamily: "var(--font-heading)" }}>Aa</span>
            <div>
              <b style={{ fontFamily: "var(--font-heading)" }}>Inter</b>
              <span>{c.heading}</span>
              <small>400 · 500</small>
            </div>
          </div>
          <div className="bi-font">
            <span className="bi-aa" style={{ fontFamily: "var(--font-display)" }}>01</span>
            <div>
              <b style={{ fontFamily: "var(--font-display)" }}>Jost</b>
              <span>{c.display}</span>
              <small>400 · 500</small>
            </div>
          </div>
          <div className="bi-font">
            <span className="bi-aa" style={{ fontFamily: "var(--font-body)" }}>Aa</span>
            <div>
              <b>Hanken Grotesk</b>
              <span>{c.body}</span>
              <small>400 · 500 · 600</small>
            </div>
          </div>
          <div className="bi-sample">
            <p className="bi-sample-h">{c.sampleH}</p>
            <p>{c.sampleP}</p>
          </div>
        </div>
      </section>

      <section className="wrap bi-sec" aria-labelledby="bi-use">
        <h2 id="bi-use" className="bi-h">{c.inUse}</h2>
        <div className="bi-use" data-reveal>
          <Image src="/photos/hero-twilight.webp" alt={getDict(lang).photos["hero-twilight"]} fill sizes="(max-width: 960px) 100vw, 1200px" />
          <div className="bi-use-inner">
            <p className="hero-eyebrow">{c.pill}</p>
            <p className="bi-use-h">
              {c.sampleH.replace(/\.$/, "")} <span className="steps-accent">{lang === "nl" ? "Uw huurders blijven." : "Your tenants stay."}</span>
            </p>
            <div className="bi-buttons">
              <span className="btn btn-accent">{c.cta}</span>
              <span className="btn btn-light">{c.call}</span>
              <span className="bi-glass">{c.more}</span>
            </div>
          </div>
        </div>
      </section>
      <ScrollFx />
    </>
  );
}
