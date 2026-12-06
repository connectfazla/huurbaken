import type { MetadataRoute } from "next";
import { href, locales, pages, type PageKey } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

// Every page in both languages, each entry listing its translations (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pages) as PageKey[]).flatMap((key) =>
    locales.map((lang) => ({
      url: `${siteUrl}${href(lang, key)}`,
      changeFrequency: "monthly" as const,
      priority: key === "home" ? 1 : key === "offer" ? 0.9 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}${href(l, key)}`])) },
    })),
  );
}
