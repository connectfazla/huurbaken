import { isLeadId, parseLead, parsePartialLead } from "@/lib/lead";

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

  // stage "partial" = step 1 of the form (address, phone, consent); the full submit
  // later completes the same row through its id.
  const partial = body.stage === "partial";
  const id = isLeadId(body.id) ? body.id : crypto.randomUUID();
  let row: Record<string, unknown>;
  if (partial) {
    const { lead, errors } = parsePartialLead(body);
    if (!lead) return Response.json({ ok: false, errors }, { status: 422 });
    row = {
      id,
      stage: "partial",
      phone: lead.phone,
      country: lead.country,
      postcode: lead.postcode,
      house_number: lead.houseNumber,
      city: lead.city || null,
      lang: lead.lang,
      consent_at: new Date().toISOString(),
    };
  } else {
    const { lead, errors } = parseLead(body);
    if (!lead) return Response.json({ ok: false, errors }, { status: 422 });
    row = {
      id,
      stage: "complete",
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
    };
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  // Demo mode: no database configured. Input is still validated above; nothing is stored,
  // and the visitor gets the normal thank-you. Logs carry no personal data.
  if (!url || !key) {
    console.info("leads: demo mode, not stored", { stage: row.stage, country: row.country, postcode: row.postcode });
    return Response.json({ ok: true, demo: true }, { status: 200 });
  }

  // ponytail: anyone holding a lead's random id could overwrite that row; ids only live in the browser tab that made them.
  const res = await fetch(`${url}/rest/v1/leads?on_conflict=id`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify(row),
  });

  if (!res.ok) {
    console.error("leads: insert failed", res.status, await res.text());
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true }, { status: 201 });
}
