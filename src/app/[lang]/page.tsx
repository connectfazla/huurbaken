import { notFound } from "next/navigation";
import { getDict } from "@/content";
import { Hero } from "@/components/Hero";
import { ScrollFx } from "@/components/ScrollFx";
import { Buy, Close, Compare, Faq, Guarantees, Regions, Stats, Steps, Who } from "@/components/Sections";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  return isLocale(lang) ? pageMeta(lang, "home") : {};
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <>
      <Hero lang={lang} t={t} />
      <Stats t={t} showNote={false} />
      <Guarantees lang={lang} t={t} />
      <Steps lang={lang} t={t} />
      <Compare lang={lang} t={t} />
      <Buy t={t} />
      <Regions lang={lang} t={t} />
      <Who t={t} />
      <Faq t={t} lang={lang} limit={6} />
      <Close lang={lang} t={t} />
      {/* last in the page, so its effect runs after this page has hydrated */}
      <ScrollFx />
    </>
  );
}
