import type { Dict } from "@/content";
import { href, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

// schema.org structured data. "<" is escaped so page text can't close the script tag.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

// Every page: the company and the website. Fictional company, test contact details.
export function orgSchema(lang: Locale, t: Dict) {
  const [street, city] = t.footer.address;
  const [postalCode, ...locality] = city.split(" ");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#org`,
        name: "Huurbaken",
        legalName: t.footer.company,
        url: `${siteUrl}${href(lang, "home")}`,
        logo: `${siteUrl}/brand/huurbaken-mark-512.png`,
        description: t.meta.home.description,
        email: t.footer.email,
        telephone: t.footer.phone.replace(/\s/g, ""),
        address: {
          "@type": "PostalAddress",
          streetAddress: street,
          postalCode,
          addressLocality: locality.join(" "),
          addressCountry: "DE",
        },
        areaServed: [
          { "@type": "Country", name: "Germany" },
          { "@type": "Country", name: "Netherlands" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Huurbaken",
        inLanguage: ["nl", "en"],
        publisher: { "@id": `${siteUrl}/#org` },
      },
    ],
  };
}

export function faqSchema(t: Dict) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };
}
