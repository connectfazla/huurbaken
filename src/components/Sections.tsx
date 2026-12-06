import Image from "next/image";
import * as motion from "motion/react-client";
import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import type { Dict } from "@/content";
import { map } from "@/lib/map-data";
import { LogoMark } from "./Logo";
import { Arrow, Check, Minus, NoFee, Phone, Stamp, Users, Wrench } from "./Icons";

// Inner pages open like the home page: a rounded photo banner under the floating nav,
// glass pill, white headline with the warm gradient on the last word, intro with a rule.
// (Mobbin: Airbnb Luxe, Sonder and Kinfolk inner-page photo headers.)
const ease = [0.16, 1, 0.3, 1] as const;
const rise = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay: 0.1 + i * 0.08 },
  "data-motion": "",
});

// SEO alt text for a photo path, from the dictionary ("/photos/canal-row.webp" -> t.photos["canal-row"]).
export const photoAlt = (t: Dict, src: string) =>
  t.photos[src.replace(/^.*\/|\.webp$/g, "") as keyof Dict["photos"]] ?? "";

export function PageHead({
  title,
  intro,
  photo,
  alt,
  eyebrow,
  caption,
  compact = false,
}: {
  title: string;
  intro: string;
  photo: string;
  alt: string;
  eyebrow: string;
  caption?: string;
  compact?: boolean;
}) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <header className={`page-banner${compact ? " is-compact" : ""}`}>
      <div className="page-banner-photo" data-parallax>
        <Image src={photo} alt={alt} fill priority sizes="100vw" />
      </div>
      <div className="wrap page-banner-inner">
        <motion.p className="hero-eyebrow" {...rise(0)}>{eyebrow}</motion.p>
        <motion.h1 {...rise(1)}>
          {words.length > 0 && <>{words.join(" ")} </>}
          <span className="steps-accent">{last}</span>
        </motion.h1>
        <motion.p className="page-banner-intro" {...rise(2)}>{intro}</motion.p>
      </div>
      {caption && <p className="page-banner-caption">{caption}</p>}
    </header>
  );
}

// Three or four big numbers in a quiet row (Mobbin: Legora, Circle).
export function Stats({ t, showNote = true }: { t: Dict; showNote?: boolean }) {
  return (
    <section className="wrap stats" aria-label={showNote ? t.stats.note : undefined}>
      <dl data-reveal-stagger>
        {t.stats.items.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd data-count>{s.value}</dd>
          </div>
        ))}
      </dl>
      {showNote && <p className="stats-note">{t.stats.note}</p>}
    </section>
  );
}

const gIcons = [Users, NoFee, Wrench, Stamp];

// Law statement left, ruled guarantee rows right (Mobbin: Titan, Complex Law).
export function Guarantees({ lang, t }: { lang: Locale; t: Dict }) {
  return (
    <section className="wrap guarantees" aria-labelledby="law-title">
      <div className="g-lead" data-reveal>
        <h2 id="law-title">{t.law.title}</h2>
        <p>{t.law.body}</p>
        <p className="law-refs">{t.law.refs}</p>
        <Link href={href(lang, "offer")} className="btn btn-dark">{t.guarantees.cta} <Arrow size={18} /></Link>
      </div>
      <ul className="g-rows" data-reveal-stagger>
        {t.guarantees.items.map((g, i) => {
          const Icon = gIcons[i];
          return (
            <li key={g.title}>
              <span className="g-icon"><Icon size={22} /></span>
              <div>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// Deep green rounded band with step cards (client ref 1), time label per step (Mobbin: Ramp),
// CTA on the heading row (Hims).
// Solid green section, text never sits on a photo. Left: a photo card pinned while the
// timeline scrolls, swapping to the active step, with a glass counter on it (hero language).
// Right: numbered timeline, a gradient rail fills as you go. (Mobbin: Samara "As easy as yes",
// Dovetail hiring process.) ScrollFx drives it; without JS all steps show and photo 1 stays.
const stepPhotos = [
  "/photos/about-kaiserswerth.webp",
  "/photos/process-call.webp",
  "/photos/altbau-facade.webp",
  "/photos/couple-papers.webp",
  "/photos/process-offer.webp",
];

export function Steps({ lang, t }: { lang: Locale; t: Dict }) {
  const words = t.how.title.split(" ");
  const last = words.pop();
  const steps = t.how.steps;
  return (
    <section className="steps" data-steps aria-labelledby="steps-title">
      <div className="wrap">
        <header className="steps-head" data-reveal>
          <div>
            <p className="hero-eyebrow">{t.how.eyebrow}</p>
            <h2 id="steps-title">
              {words.join(" ")} <span className="steps-accent">{last}</span>
            </h2>
          </div>
          <div>
            <p className="steps-intro">{t.how.intro}</p>
            <Link href={href(lang, "offer")} className="btn btn-accent">{t.nav.cta} <Arrow size={18} /></Link>
          </div>
        </header>

        <div className="steps-body">
          <div className="steps-media" aria-hidden="true">
            {steps.map((s, i) => (
              <Image
                key={s.title}
                src={stepPhotos[i % stepPhotos.length]}
                alt={photoAlt(t, stepPhotos[i % stepPhotos.length])}
                fill
                sizes="(max-width: 960px) 100vw, 45vw"
                className={i === 0 ? "is-on" : undefined}
                data-step-photo={i}
              />
            ))}
            <div className="steps-meter">
              <span className="steps-count">
                <b data-step-count>01</b> / {String(steps.length).padStart(2, "0")}
              </span>
              <span className="steps-label" data-step-label>{steps[0].label}</span>
              <span className="steps-bar"><i data-step-bar /></span>
            </div>
          </div>

          <ol className="steps-list">
            {steps.map((s, i) => (
              <li key={s.title} data-step={i} data-label={s.label}>
                <span className="step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <span className="step-when">{s.measure}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// Us vs. the usual route, one highlighted column (Mobbin: Visitors vs Google Analytics,
// Superpower vs annual physical). A real table; on phones each row stacks: label, then both answers.
export function Compare({ lang, t }: { lang: Locale; t: Dict }) {
  const c = t.compare;
  return (
    <section className="wrap compare" aria-labelledby="compare-title">
      <div className="section-head compare-head" data-reveal>
        <div>
          <h2 id="compare-title">{c.title}</h2>
          <p>{c.intro}</p>
        </div>
        <Link href={href(lang, "offer")} className="btn btn-accent">{t.guarantees.cta} <Arrow size={18} /></Link>
      </div>
      <table className="compare-table" data-reveal>
        <thead>
          <tr>
            <td aria-hidden="true" />
            <th scope="col" className="is-us"><LogoMark size={26} /> {c.us}</th>
            <th scope="col">{c.them}</th>
          </tr>
        </thead>
        <tbody>
          {c.rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td className="is-us"><Check size={18} className="cmp-yes" /> {r.us}</td>
              <td><Minus size={18} className="cmp-no" /> {r.them}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="compare-note">{c.note}</p>
    </section>
  );
}

const typePhotos = [
  "/photos/brick-street.webp",
  "/photos/gabled-row.webp",
  "/photos/altbau-facade.webp",
  "/photos/canal-colour.webp",
  "/photos/dutch-house.webp",
  "/photos/doorbell.webp",
];

// Photo on top, label and one detail line below (Mobbin: Oyster, Wise).
export function Buy({ t, heading = true }: { t: Dict; heading?: boolean }) {
  const b = t.buy;
  return (
    <section className="wrap buy" aria-labelledby={heading ? "buy-title" : undefined} aria-label={heading ? undefined : b.title}>
      {heading && (
        <div className="section-head" data-reveal>
          <h2 id="buy-title">{b.title}</h2>
          <p>{b.intro}</p>
        </div>
      )}
      <ul className="type-cards" data-reveal-stagger>
        {b.types.map((p, i) => (
          <li key={p.name}>
            <div className="type-photo" data-parallax>
              <Image src={typePhotos[i]} alt={photoAlt(t, typePhotos[i])} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px" />
            </div>
            <h3>{p.name}</h3>
            <p>{p.note}</p>
          </li>
        ))}
      </ul>
      <div className="condition" data-reveal>
        <h3>{b.conditionTitle}</h3>
        <p>{b.condition}</p>
      </div>
    </section>
  );
}

// Dot map of the Netherlands and western Germany (generated, see src/lib/map-data.ts),
// region rows with town pills beside it. Phone: heading, map, then the rows.
const phoneLabels = new Set(["Amsterdam", "Rotterdam", "Utrecht", "Düsseldorf", "Köln", "Münster", "Osnabrück", "Oldenburg"]);
const labelLeft = new Set(["Rotterdam", "Amsterdam", "Maastricht"]);

export function Regions({ lang, t }: { lang: Locale; t: Dict }) {
  const r = t.regionsBlock;
  return (
    <section className="wrap regions" aria-labelledby="regions-title">
      <div className="regions-head" data-reveal>
        <h2 id="regions-title">{r.title}</h2>
        <p>{r.intro}</p>
      </div>

      <figure className="map-card" data-reveal>
        <svg viewBox={map.viewBox} role="img" aria-label={r.mapLabel} className="map">
          <path d={map.muted} className="map-dots map-muted" />
          <path d={map.nl} className="map-dots map-active" />
          <path d={map.de} className="map-dots map-active" />
          {map.cities.map((c) => {
            const hq = c.name === "Düsseldorf";
            const left = labelLeft.has(c.name);
            return (
              <g key={c.name} className={`map-city${hq ? " is-hq" : ""}${phoneLabels.has(c.name) ? " on-phone" : ""}`}>
                {hq && <circle cx={c.x} cy={c.y} r="14" className="map-pulse" />}
                <circle cx={c.x} cy={c.y} r={hq ? 7 : 4.5} className="map-pin" />
                {c.label && (
                  <text x={c.x + (left ? -10 : 10)} y={c.y + 5} textAnchor={left ? "end" : "start"} className="map-label">
                    {c.name}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <figcaption className="map-legend">
          <span><i className="lg-dot" aria-hidden="true" /> {r.legendBuy}</span>
          <span><i className="lg-hq" aria-hidden="true" /> {r.legendHq}</span>
        </figcaption>
      </figure>

      <div className="regions-list">
        <ul data-reveal-stagger>
          {r.groups.map((g) => (
            <li key={g.name}>
              <h3>
                {g.name} <span>{g.towns.length} {r.cities}</span>
              </h3>
              <ul className="town-pills">
                {g.towns.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </li>
          ))}
        </ul>
        <p className="region-fallback">
          <Link href={href(lang, "offer")}>{r.fallback} <Arrow size={16} /></Link>
        </p>
      </div>
    </section>
  );
}

// 50/50 photo and text (Mobbin: YLLW), scenarios as a short list.
export function Who({ t }: { t: Dict }) {
  return (
    <section className="wrap who" aria-labelledby="who-title">
      <div className="who-photo" data-parallax data-reveal>
        <Image src="/photos/couple-papers.webp" alt={t.photos["couple-papers"]} fill sizes="(max-width: 900px) 100vw, 600px" />
      </div>
      <div>
        <h2 id="who-title">{t.who.title}</h2>
        <ul className="who-list" data-reveal-stagger>
          {t.who.items.map((w) => (
            <li key={w.title}>
              <Check size={20} />
              <div>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Centred heading over full-width rounded rows (Mobbin: Origin).
export function Faq({ t, limit, lang }: { t: Dict; limit?: number; lang: Locale }) {
  const items = limit ? t.faq.items.slice(0, limit) : t.faq.items;
  return (
    <section className="wrap faq" aria-labelledby={limit ? "faq-title" : undefined} aria-label={limit ? undefined : t.faq.title}>
      {limit && <h2 id="faq-title" data-reveal>{t.faqTeaser.title}</h2>}
      <div className="faq-list" data-reveal-stagger>
        {items.map((f) => (
          <details key={f.q} name="faq">
            <summary>
              <span>{f.q}</span>
              <svg className="chev" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      {limit && (
        <p className="faq-more">
          <Link className="btn btn-outline" href={href(lang, "faq")}>{t.faqTeaser.more}</Link>
        </p>
      )}
    </section>
  );
}

// Photo half + headline, 3-step recap and one button (Mobbin: Patreon, Airbnb),
// secondary call action (Stripe).
export function Close({ lang, t }: { lang: Locale; t: Dict }) {
  const phone = t.footer.phone;
  return (
    <section className="wrap" aria-labelledby="close-title">
      <div className="close" data-reveal>
        <div className="close-photo" data-parallax>
          <Image src="/photos/canal-row.webp" alt={t.photos["canal-row"]} fill sizes="(max-width: 900px) 100vw, 600px" />
        </div>
        <div className="close-copy">
          <h2 id="close-title">{t.close.title}</h2>
          <ol className="close-steps" data-reveal-stagger>
            {t.closeBlock.steps.map((s, i) => (
              <li key={s}><span aria-hidden="true">{i + 1}</span>{s}</li>
            ))}
          </ol>
          <div className="close-actions">
            <Link href={href(lang, "offer")} className="btn btn-accent">{t.heroForm.submit}</Link>
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="btn btn-ghost-light">
              <Phone size={18} /> {t.closeBlock.call}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
