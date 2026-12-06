import Image from "next/image";
import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import type { Dict } from "@/content";
import { Arrow, Check, NoFee, Phone, Stamp, Users, Wrench } from "./Icons";

export function PageHead({ title, intro, photo }: { title: string; intro: string; photo?: string }) {
  // With photo: title left, rounded photo right (Mobbin: PayPal). Without: text only (Fuser).
  return (
    <header className={`wrap page-head${photo ? " has-photo" : ""}`}>
      <div>
        <h1>{title}</h1>
        <p className="page-intro">{intro}</p>
      </div>
      {photo && (
        <div className="page-photo" data-parallax>
          <Image src={photo} alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
        </div>
      )}
    </header>
  );
}

// Three or four big numbers in a quiet row (Mobbin: Legora, Circle). Sample data, labelled as such.
export function Stats({ t }: { t: Dict }) {
  return (
    <section className="wrap stats" aria-label={t.stats.note}>
      <dl data-reveal-stagger>
        {t.stats.items.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd data-count>{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="stats-note">{t.stats.note}</p>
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
export function Steps({ lang, t, heading = true }: { lang: Locale; t: Dict; heading?: boolean }) {
  return (
    <section className="wrap" aria-labelledby={heading ? "steps-title" : undefined} aria-label={heading ? undefined : t.how.title}>
      <div className="band" data-reveal>
        {heading && (
          <div className="band-head">
            <div>
              <h2 id="steps-title">{t.how.title}</h2>
              <p>{t.how.intro}</p>
            </div>
            <Link href={href(lang, "offer")} className="btn btn-light">{t.nav.cta} <Arrow size={18} /></Link>
          </div>
        )}
        <ol className="step-cards" data-reveal-stagger>
          {t.how.steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-when">{s.measure}</span>
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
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
              <Image src={typePhotos[i]} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px" />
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

// Headline left, town columns right, fallback line (Mobbin: Airbnb city list).
export function Regions({ lang, t }: { lang: Locale; t: Dict }) {
  const r = t.regionsBlock;
  return (
    <section className="wrap regions" aria-labelledby="regions-title">
      <div data-reveal>
        <h2 id="regions-title">{r.title}</h2>
        <p>{r.intro}</p>
      </div>
      <div className="region-cols" data-reveal-stagger>
        {r.groups.map((g) => (
          <div key={g.name}>
            <h3>{g.name}</h3>
            <ul>{g.towns.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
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
        <Image src="/photos/couple-papers.webp" alt="" fill sizes="(max-width: 900px) 100vw, 600px" />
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
          <Image src="/photos/canal-row.webp" alt="" fill sizes="(max-width: 900px) 100vw, 600px" />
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
