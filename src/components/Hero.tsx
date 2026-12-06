import Image from "next/image";
import * as motion from "motion/react-client";
import { href, type Locale } from "@/lib/i18n";
import { propertyTypes } from "@/lib/lead";
import type { Dict } from "@/content";
import { Shield } from "./Icons";
import { HeroGL } from "./HeroGL";

// Entrance: each block rises in, 80 ms apart. data-motion lets the <noscript> rule show them without JS.
const ease = [0.16, 1, 0.3, 1] as const;
const rise = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease, delay: 0.15 + i * 0.08 },
  "data-motion": "",
});

// Full-bleed photo hero, headline bottom-left (Mobbin: Uber Eats, Care.com),
// slim glass form bar on the photo, left edge on the headline's (Klook, Rentalcars layout),
// shield trust line under it (Nextdoor). Plain GET form: works without JS
// and lands on the full offer form with these fields filled in.
export function Hero({ lang, t }: { lang: Locale; t: Dict }) {
  const f = t.heroForm;
  const [h1a, h1b] = t.hero.h1.split(/(?<=\.)\s/);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-photo">
        <Image
          src="/photos/hero-twilight.webp"
          alt={t.photos["hero-twilight"]}
          fill
          priority
          sizes="100vw"
          className="hero-img"
        />
        <HeroGL src="/photos/hero-twilight.webp" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div>
              <motion.p className="hero-eyebrow" {...rise(0)}>
                {t.hero.eyebrow}
              </motion.p>
              {/* Second sentence (the promise) gets the warm gradient. */}
              <motion.h1 id="hero-title" {...rise(1)}>
                {h1a} <span className="hero-accent">{h1b}</span>
              </motion.h1>
            </div>
            <motion.p className="hero-lead" {...rise(2)}>
              {t.hero.lead}
            </motion.p>
          </div>

          <motion.form
            {...rise(3)}
            className="hero-form"
            action={href(lang, "offer")}
            method="get"
            aria-label={f.title}
          >
            <fieldset className="hf-field hf-country">
              <legend className="hf-label">{f.country}</legend>
              <div className="seg">
                {(["NL", "DE"] as const).map((c, i) => (
                  <label key={c}>
                    <input
                      type="radio"
                      name="country"
                      value={c}
                      defaultChecked={i === 0}
                    />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="hf-field">
              <span className="hf-label">{f.postcode}</span>
              <input
                name="postcode"
                autoComplete="postal-code"
                maxLength={8}
                placeholder="1234 AB"
              />
            </label>
            <label className="hf-field hf-narrow">
              <span className="hf-label">{f.houseNumber}</span>
              <input name="houseNumber" maxLength={10} placeholder="12" />
            </label>
            <label className="hf-field">
              <span className="hf-label">{f.type}</span>
              <select name="propertyType" defaultValue="">
                <option value="" disabled>
                  {f.typePlaceholder}
                </option>
                {propertyTypes.map((p) => (
                  <option key={p} value={p}>
                    {t.offer.fields.propertyTypes[p]}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="btn btn-accent hf-submit">
              {f.submit}
            </button>
          </motion.form>

          <motion.ul className="hero-trust" {...rise(4)}>
            {f.trust.map((x) => (
              <li key={x}>
                <Shield size={16} /> {x}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
