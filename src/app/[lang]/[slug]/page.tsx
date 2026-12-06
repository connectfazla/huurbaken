import { notFound } from "next/navigation";
import { getDict, type Dict } from "@/content";
import { isLocale, keyFromSlug, locales, pages, type Locale, type PageKey } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { Buy, Close, Faq, Guarantees, PageHead, Regions, Stats, Steps } from "@/components/Sections";
import { LeadForm } from "@/components/LeadForm";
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
          <PageHead title={t.how.title} intro={t.how.intro} photo="/photos/couple-papers.webp" />
          <Steps lang={lang} t={t} heading={false} />
          <Guarantees lang={lang} t={t} />
          <Close lang={lang} t={t} />
        </>
      );
    case "buy":
      return (
        <>
          <PageHead title={t.buy.title} intro={t.buy.intro} photo="/photos/altbau-facade.webp" />
          <Buy t={t} heading={false} />
          <Regions lang={lang} t={t} />
          <Close lang={lang} t={t} />
        </>
      );
    case "about":
      return (
        <>
          <PageHead title={t.about.title} intro={t.about.intro} photo="/photos/canal-colour.webp" />
          <div className="wrap about">
            <div className="prose">
              {t.about.sections.map((s) => (
                <section key={s.title}>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                </section>
              ))}
            </div>
            <aside className="facts-card" aria-labelledby="facts-title">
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
          <Stats t={t} />
          <Close lang={lang} t={t} />
        </>
      );
    case "faq":
      return (
        <>
          <PageHead title={t.faq.title} intro={t.faq.intro} />
          <Faq t={t} lang={lang} />
          <Close lang={lang} t={t} />
        </>
      );
    case "offer":
      return (
        <>
          <PageHead title={t.offer.title} intro={t.offer.intro} />
          <div className="wrap offer">
            <LeadForm lang={lang} t={t} />
          </div>
        </>
      );
    case "privacy":
      return (
        <>
          <PageHead title={t.privacy.title} intro={t.privacy.updated} />
          <div className="wrap prose privacy">
            {t.privacy.sections.map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.body}</p>
              </section>
            ))}
          </div>
        </>
      );
    default:
      notFound();
  }
}
