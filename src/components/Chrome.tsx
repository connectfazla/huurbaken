import Image from "next/image";
import Link from "next/link";
import { href, type Locale, type PageKey } from "@/lib/i18n";
import type { Dict } from "@/content";
import { Logo } from "./Logo";
import { LangSwitch } from "./LangSwitch";
import { MenuCloser } from "./MenuCloser";
import { Arrow, Close, Menu, Phone } from "./Icons";

const navKeys = ["how", "buy", "about", "faq"] as const satisfies readonly PageKey[];

// Floating white pill nav (Mobbin: Superpower, VanMoof). Sits over the home hero photo.
export function Header({ lang, t }: { lang: Locale; t: Dict }) {
  return (
    <header className="site-header">
      <a className="skip" href="#main">{t.nav.skip}</a>
      <div className="wrap">
        <div className="pill-nav">
          <Link href={href(lang, "home")} className="logo-link">
            <Logo label={t.nav.home} />
          </Link>
          <nav className="nav-desktop" aria-label={t.nav.menu}>
            <ul>
              {navKeys.map((k) => (
                <li key={k}><Link href={href(lang, k)}>{t.nav[k]}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="nav-end">
            <LangSwitch lang={lang} label={t.nav.lang} />
            <Link href={href(lang, "offer")} className="btn btn-accent btn-nav">{t.nav.cta}</Link>
            <button className="menu-btn" popoverTarget="mobile-nav" aria-label={t.nav.menu}>
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen menu (Mobbin: Open), language on top and CTA pinned at the bottom (Quartz). */}
      <div id="mobile-nav" popover="auto" className="mobile-nav">
        <div className="mobile-top">
          <LangSwitch lang={lang} label={t.nav.lang} />
          <button className="menu-btn menu-close" popoverTarget="mobile-nav" popoverTargetAction="hide" aria-label={t.nav.close}>
            <Close size={22} />
          </button>
        </div>
        <nav aria-label={t.nav.menu}>
          <ul>
            <li><Link href={href(lang, "home")}>Home <Arrow /></Link></li>
            {navKeys.map((k) => (
              <li key={k}><Link href={href(lang, k)}>{t.nav[k]} <Arrow /></Link></li>
            ))}
          </ul>
        </nav>
        <Link href={href(lang, "offer")} className="btn btn-accent btn-block">{t.nav.cta}</Link>
      </div>
      <MenuCloser />
    </header>
  );
}

export function Footer({ lang, t }: { lang: Locale; t: Dict }) {
  const f = t.footer;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/brand/huurbaken-logo-reversed.svg" alt="Huurbaken" width={222} height={40} />
            <address>
              {f.company}
              {f.address.map((l) => (
                <span key={l}><br />{l}</span>
              ))}
            </address>
          </div>
          <nav aria-labelledby="footer-pages">
            <h2 className="footer-h" id="footer-pages">{f.pagesTitle}</h2>
            <ul className="footer-links">
              {(["how", "buy", "about", "faq", "offer", "privacy"] as const).map((k) => (
                <li key={k}>
                  <Link href={href(lang, k)}>{k === "offer" ? t.nav.cta : k === "privacy" ? t.privacy.title : t.nav[k]}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-contact">
            <h2 className="footer-h">{f.contactTitle}</h2>
            <a className="footer-phone" href={`tel:${f.phone.replace(/\s/g, "")}`}>
              <Phone size={20} />
              {f.phone}
            </a>
            <a className="footer-email" href={`mailto:${f.email}`}>{f.email}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {f.company}</span>
          <Link href={href(lang, "privacy")}>{t.privacy.title}</Link>
        </div>
      </div>
    </footer>
  );
}
