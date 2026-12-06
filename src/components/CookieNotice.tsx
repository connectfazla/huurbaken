"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { href, type Locale } from "@/lib/i18n";
import type { Dict } from "@/content";

const KEY = "hb-cookie-choice";

// Small bottom-right card. Both choices get the same weight (no dark pattern);
// the site sets no tracking cookies either way, so the choice is only remembered.
export function CookieNotice({ lang, t }: { lang: Locale; t: Dict["cookie"] }) {
  const [open, setOpen] = useState(false);

  // Wait until after the hero entrance so the two don't compete.
  useEffect(() => {
    if (localStorage.getItem(KEY)) return;
    const id = setTimeout(() => setOpen(true), 1400);
    return () => clearTimeout(id);
  }, []);

  const choose = (v: "all" | "essential") => {
    localStorage.setItem(KEY, v);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          className="cookie"
          role="region"
          aria-label={t.label}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="cookie-title">{t.title}</h2>
          <p>
            {t.body} <Link href={href(lang, "privacy")}>{t.more}</Link>
          </p>
          <div className="cookie-actions">
            <button type="button" className="btn btn-outline" onClick={() => choose("essential")}>
              {t.decline}
            </button>
            <button type="button" className="btn btn-dark" onClick={() => choose("all")}>
              {t.accept}
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
