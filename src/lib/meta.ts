import type { Metadata } from "next";
import { getDict } from "@/content";
import { href, locales, type Locale, type PageKey } from "./i18n";

export function pageMeta(lang: Locale, key: PageKey): Metadata {
  const m = getDict(lang).meta[key];
  return {
    title: key === "home" ? m.title : `${m.title} | Huurbaken`,
    description: m.description,
    alternates: {
      canonical: href(lang, key),
      languages: { ...Object.fromEntries(locales.map((l) => [l, href(l, key)])), "x-default": href("nl", key) },
    },
    openGraph: { title: m.title, description: m.description, siteName: "Huurbaken", locale: lang === "nl" ? "nl_NL" : "en_GB", type: "website" },
  };
}
