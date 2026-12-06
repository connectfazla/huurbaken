import Image from "next/image";
import { href, type Locale } from "@/lib/i18n";
import { propertyTypes } from "@/lib/lead";
import type { Dict } from "@/content";
import { Shield } from "./Icons";

// Full-bleed photo hero, headline bottom-left (Mobbin: Uber Eats, Care.com),
// white form bar overlapping the photo's bottom edge (Klook, Rentalcars),
// shield trust line under it (Nextdoor). Plain GET form: works without JS
// and lands on the full offer form with these fields filled in.
export function Hero({ lang, t }: { lang: Locale; t: Dict }) {
  const f = t.heroForm;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-photo">
          <Image
            src="/photos/dutch-house.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-img"
          />
        <div className="wrap hero-copy">
          <h1 id="hero-title">{t.hero.h1}</h1>
          <p>{t.hero.lead}</p>
        </div>
      </div>

      <div className="wrap">
        <form className="hero-form" action={href(lang, "offer")} method="get" aria-label={f.title}>
          <fieldset className="hf-field hf-country">
            <legend className="hf-label">{f.country}</legend>
            <div className="seg">
              {(["NL", "DE"] as const).map((c, i) => (
                <label key={c}>
                  <input type="radio" name="country" value={c} defaultChecked={i === 0} />
                  <span>{c}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="hf-field">
            <span className="hf-label">{f.postcode}</span>
            <input name="postcode" autoComplete="postal-code" maxLength={8} placeholder="1234 AB" />
          </label>
          <label className="hf-field hf-narrow">
            <span className="hf-label">{f.houseNumber}</span>
            <input name="houseNumber" maxLength={10} placeholder="12" />
          </label>
          <label className="hf-field">
            <span className="hf-label">{f.type}</span>
            <select name="propertyType" defaultValue="">
              <option value="" disabled>{f.typePlaceholder}</option>
              {propertyTypes.map((p) => (
                <option key={p} value={p}>{t.offer.fields.propertyTypes[p]}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn btn-accent hf-submit">{f.submit}</button>
        </form>

        <ul className="hero-trust">
          {f.trust.map((x) => (
            <li key={x}><Shield size={18} /> {x}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
