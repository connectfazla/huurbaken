// Shared by the browser form and the API route, so both validate the same way.

export const propertyTypes = ["house", "apartment", "building", "portfolio", "other"] as const;
export const occupancies = ["full", "partial", "vacant"] as const;
export const countries = ["NL", "DE"] as const;

export type Lead = {
  name: string;
  email: string;
  phone: string;
  country: (typeof countries)[number];
  postcode: string;
  houseNumber: string;
  city: string;
  propertyType: (typeof propertyTypes)[number];
  units: number;
  occupancy: (typeof occupancies)[number];
  message: string;
  consent: boolean;
  lang: "nl" | "en";
};

// Step 1 of the offer form. It is saved on its own as soon as it is complete, so the
// team can call owners who stop halfway (they gave consent in that step).
export const step1Fields = ["country", "postcode", "houseNumber", "phone", "consent"] as const;
export type PartialLead = Pick<Lead, (typeof step1Fields)[number] | "city" | "lang">;

export const isLeadId = (v: unknown): v is string =>
  typeof v === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

export type LeadErrors = Partial<Record<keyof Lead, "required" | "invalid">>;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneOf = <T extends readonly string[]>(list: T, v: unknown) =>
  (list as readonly unknown[]).includes(v) ? (v as T[number]) : undefined;

export const postcodePattern = { NL: /^\d{4}\s?[A-Za-z]{2}$/, DE: /^\d{5}$/ };

export function parseLead(input: Record<string, unknown>): { lead?: Lead; errors: LeadErrors } {
  const errors: LeadErrors = {};
  const name = str(input.name, 120);
  const email = str(input.email, 200);
  const phone = str(input.phone, 40);
  const country = oneOf(countries, input.country);
  const postcode = str(input.postcode, 10).toUpperCase();
  const houseNumber = str(input.houseNumber, 12);
  const city = str(input.city, 80);
  const propertyType = oneOf(propertyTypes, input.propertyType);
  const occupancy = oneOf(occupancies, input.occupancy);
  const units = Number(input.units ?? 1);
  const message = str(input.message, 2000);
  const consent = input.consent === true || input.consent === "on" || input.consent === "true";
  const lang = input.lang === "en" ? "en" : "nl";

  if (name.length < 2) errors.name = name ? "invalid" : "required";
  if (!email) errors.email = "required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "invalid";
  if (!phone) errors.phone = "required";
  else if (!/^\+?[0-9 ()-]{6,20}$/.test(phone)) errors.phone = "invalid";
  if (!country) errors.country = "required";
  if (!postcode) errors.postcode = "required";
  else if (country && !postcodePattern[country].test(postcode)) errors.postcode = "invalid";
  if (!houseNumber) errors.houseNumber = "required";
  if (!propertyType) errors.propertyType = "required";
  if (!occupancy) errors.occupancy = "required";
  if (!Number.isInteger(units) || units < 1 || units > 999) errors.units = "invalid";
  if (!consent) errors.consent = "required";

  if (Object.keys(errors).length) return { errors };
  return {
    errors,
    lead: {
      name, email, phone, country: country!, postcode, houseNumber, city,
      propertyType: propertyType!, units, occupancy: occupancy!, message, consent, lang,
    },
  };
}

export function parsePartialLead(input: Record<string, unknown>): { lead?: PartialLead; errors: LeadErrors } {
  const all = parseLead(input).errors;
  const errors = Object.fromEntries(
    Object.entries(all).filter(([k]) => (step1Fields as readonly string[]).includes(k)),
  ) as LeadErrors;
  if (Object.keys(errors).length) return { errors };
  const country = input.country as PartialLead["country"];
  return {
    errors,
    lead: {
      country,
      postcode: str(input.postcode, 10).toUpperCase(),
      houseNumber: str(input.houseNumber, 12),
      city: str(input.city, 80),
      phone: str(input.phone, 40),
      consent: true,
      lang: input.lang === "en" ? "en" : "nl",
    },
  };
}
