import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Hanken_Grotesk, Jost } from "next/font/google";
import { isLocale, locales } from "@/lib/i18n";
import { getDict } from "@/content";
import { Footer, Header } from "@/components/Chrome";
import "../globals.css";

const jost = Jost({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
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
    <html lang={lang} className={`${jost.variable} ${hanken.variable}`}>
      <body>
        <Header lang={lang} t={t} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
      </body>
    </html>
  );
}
