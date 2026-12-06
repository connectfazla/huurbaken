export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

// Page keys map to a localized slug per language. "home" has no slug.
export const pages = {
  home: { nl: "", en: "" },
  how: { nl: "werkwijze", en: "how-it-works" },
  buy: { nl: "wat-wij-kopen", en: "what-we-buy" },
  about: { nl: "over-ons", en: "about" },
  faq: { nl: "vragen", en: "faq" },
  offer: { nl: "aanbieden", en: "get-an-offer" },
  privacy: { nl: "privacy", en: "privacy" },
} as const;
export type PageKey = keyof typeof pages;

export const href = (lang: Locale, key: PageKey) =>
  pages[key][lang] ? `/${lang}/${pages[key][lang]}` : `/${lang}`;

export const keyFromSlug = (lang: Locale, slug: string): PageKey | undefined =>
  (Object.keys(pages) as PageKey[]).find((k) => k !== "home" && pages[k][lang] === slug);
