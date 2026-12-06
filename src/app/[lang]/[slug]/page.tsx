import { notFound } from "next/navigation";
import { getDict, type Dict } from "@/content";
import { isLocale, keyFromSlug, locales, pages, type Locale, type PageKey } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { Buy, Close, Compare, Faq, Guarantees, PageHead, photoAlt, Regions, Stats } from "@/components/Sections";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd, faqSchema } from "@/components/JsonLd";
import { ScrollFx } from "@/components/ScrollFx";

// Every slug is prerendered; the page body depends on which one, so no shared App Shell.
export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    (Object.keys(pages) as PageKey[]).filter((k) => k !== "home").map((k) => ({ lang, slug: pages[k][lang] })),
  );
}

async function resolve(params: PageProps<"/[lang]/[slug]">["params"]) {
  const { lang, slug } = await params;
  const key = isLocale(lang) ? keyFromSlug(lang, slug) : undefined;
  if (!isLocale(lang) || !key) notFound();
  return { lang, key };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[slug]">) {
  const { lang, key } = await resolve(params);
  return pageMeta(lang, key);
}

export default async function Page({ params }: PageProps<"/[lang]/[slug]">) {
  const { lang, key } = await resolve(params);
  const t = getDict(lang);
  return (
    <>
      <Body lang={lang} pageKey={key} t={t} />
      {/* last in the page, so its effect runs after this page has hydrated */}
      <ScrollFx />
    </>
  );
}

function Body({ lang, pageKey: key, t }: { lang: Locale; pageKey: PageKey; t: Dict }) {
  switch (key) {
    case "how":
      return (
        <>
          <PageHead eyebrow={t.hero.eyebrow} title={t.how.title} intro={t.how.intro} photo="/photos/couple-papers.webp" alt={photoAlt(t, "/photos/couple-papers.webp")} />
          <Guarantees lang={lang} t={t} />
          <Compare lang={lang} t={t} />
          <Close lang={lang} t={t} />
        </>
      );
    case "buy":
      return (
        <>
          <PageHead eyebrow={t.hero.eyebrow} title={t.buy.title} intro={t.buy.intro} photo="/photos/gabled-row.webp" alt={photoAlt(t, "/photos/gabled-row.webp")} />
          <Buy t={t} heading={false} />
          <Regions lang={lang} t={t} />
          <Close lang={lang} t={t} />
        </>
      );
    case "about":
      return (
        <>
          <PageHead
            eyebrow={t.hero.eyebrow}
            title={t.about.title}
            intro={t.about.intro}
            photo="/photos/about-kaiserswerth.webp" alt={photoAlt(t, "/photos/about-kaiserswerth.webp")}
            caption={t.about.dusseldorf}
          />
          <div className="wrap about">
            <div className="about-story" data-reveal-stagger>
              {t.about.sections.map((s) => (
                <section key={s.title}>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                </section>
              ))}
            </div>
            <aside className="about-details" aria-labelledby="facts-title" data-reveal>
              <h2 id="facts-title">{t.about.factsTitle}</h2>
              <dl>
                {t.about.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
          <Stats t={t} showNote={false} />
          <Close lang={lang} t={t} />
        </>
      );
    case "faq":
      return (
        <>
          <PageHead
            eyebrow={t.hero.eyebrow}
            title={t.faq.title}
            intro={t.faq.intro}
            photo="/photos/about-oudegracht.webp" alt={photoAlt(t, "/photos/about-oudegracht.webp")}
            caption={t.about.utrecht}
          />
          <Faq t={t} lang={lang} />
          <Close lang={lang} t={t} />
          <JsonLd data={faqSchema(t)} />
        </>
      );
    case "offer":
      return (
        <>
          <PageHead eyebrow={t.hero.eyebrow} title={t.offer.title} intro={t.offer.intro} photo="/photos/process-offer.webp" alt={photoAlt(t, "/photos/process-offer.webp")} compact />
          <div className="wrap offer">
            <LeadForm lang={lang} t={t} />
          </div>
        </>
      );
    case "privacy":
      return (
        <>
          <PageHead
            eyebrow={t.privacy.updated}
            title={t.privacy.title}
            intro={t.meta.privacy.description}
            photo="/photos/privacy-file.webp" alt={photoAlt(t, "/photos/privacy-file.webp")}
            compact
          />
          <article className="wrap privacy">
            <div className="privacy-sections">
              {t.privacy.sections.map((s) => (
                <section key={s.title}>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                </section>
              ))}
            </div>
          </article>
        </>
      );
    default:
      notFound();
  }
}
