"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, keyFromSlug, locales, type Locale } from "@/lib/i18n";

// "NL | EN" text toggle that keeps the visitor on the same page.
export function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  const slug = usePathname().split("/")[2] ?? "";
  const key = slug ? keyFromSlug(lang, slug) : "home";
  // pages outside the slug map (like /bi) keep the same slug in both languages
  return (
    <nav className="lang" aria-label={label}>
      {locales.map((l, i) => (
        <span key={l} className="lang-item">
          {i > 0 && <span className="lang-sep" aria-hidden="true">|</span>}
          <Link href={key ? href(l, key) : `/${l}/${slug}`} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </nav>
  );
}
