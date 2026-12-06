"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDict } from "@/content";
import { isLocale } from "@/lib/i18n";

export default function NotFound() {
  const seg = usePathname().split("/")[1] ?? "";
  const lang = isLocale(seg) ? seg : "nl";
  const t = getDict(lang).notFound;
  return (
    <div className="wrap page-head not-found">
      <h1>{t.title}</h1>
      <p className="page-intro">{t.body}</p>
      <Link className="text-link" href={`/${lang}`}>{t.back}</Link>
    </div>
  );
}
