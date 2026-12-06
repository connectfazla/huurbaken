import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Hanken_Grotesk, Inter, Jost } from "next/font/google";
import { isLocale, locales } from "@/lib/i18n";
import { getDict } from "@/content";
import { siteUrl } from "@/lib/site";
import { JsonLd, orgSchema } from "@/components/JsonLd";
import { Footer, Header } from "@/components/Chrome";
import { MotionProvider } from "@/components/MotionProvider";
import { CookieNotice } from "@/components/CookieNotice";
import "../globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-heading", display: "swap" });
const jost = Jost({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}


export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <html lang={lang} className={`${inter.variable} ${jost.variable} ${hanken.variable}`}>
      <body>
        <JsonLd data={orgSchema(lang, t)} />
        {/* Motion renders entrance elements hidden until JS runs; without JS, show them. */}
        <noscript>
          <style>{"[data-motion]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <MotionProvider>
          <Header lang={lang} t={t} />
          <main id="main">{children}</main>
          <Footer lang={lang} t={t} />
          <CookieNotice lang={lang} t={t.cookie} />
        </MotionProvider>
      </body>
    </html>
  );
}
