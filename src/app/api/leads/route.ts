import { parseLead } from "@/lib/lead";

// ponytail: no rate limiting beyond the honeypot; add Vercel Firewall rate rules if spam shows up.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot filled in: pretend it worked, store nothing.
  if (typeof body.website === "string" && body.website.trim()) return Response.json({ ok: true });

  const { lead, errors } = parseLead(body);
  if (!lead) return Response.json({ ok: false, errors }, { status: 422 });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("leads: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set");
    return Response.json({ ok: false }, { status: 503 });
  }

  const res = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      country: lead.country,
      postcode: lead.postcode,
      house_number: lead.houseNumber,
      city: lead.city || null,
      property_type: lead.propertyType,
      units: lead.units,
      occupancy: lead.occupancy,
      message: lead.message || null,
      lang: lead.lang,
      consent_at: new Date().toISOString(),
    }),
  });

  if (!res.ok) {
    console.error("leads: insert failed", res.status, await res.text());
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true }, { status: 201 });
}
