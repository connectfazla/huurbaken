// Run: node src/lib/lead.test.ts
import assert from "node:assert/strict";
import { isLeadId, parseLead, parsePartialLead } from "./lead.ts";

const ok = {
  name: "Jan Vermeulen", email: "jan@example.com", phone: "+31 6 1234 5678",
  country: "NL", postcode: "1234 ab", houseNumber: "12a", propertyType: "house",
  units: "1", occupancy: "full", consent: "on", lang: "nl",
};

const good = parseLead(ok);
assert.equal(Object.keys(good.errors).length, 0);
assert.equal(good.lead?.postcode, "1234 AB");

assert.equal(parseLead({ ...ok, country: "DE" }).errors.postcode, "invalid");
assert.equal(parseLead({ ...ok, country: "DE", postcode: "40210" }).errors.postcode, undefined);
assert.equal(parseLead({ ...ok, email: "nope" }).errors.email, "invalid");
assert.equal(parseLead({ ...ok, consent: undefined }).errors.consent, "required");
assert.equal(parseLead({ ...ok, propertyType: "castle" }).errors.propertyType, "required");
assert.equal(parseLead({ ...ok, units: "0" }).errors.units, "invalid");
assert.equal(parseLead({}).lead, undefined);

// step 1 alone: address + phone + consent is enough for a partial lead
const step1 = { country: "DE", postcode: "40210", houseNumber: "5", phone: "+49 211 123456", consent: "on" };
assert.ok(parsePartialLead(step1).lead);
assert.equal(parsePartialLead({ ...step1, phone: "" }).errors.phone, "required");
assert.equal(parsePartialLead({ ...step1, consent: undefined }).errors.consent, "required");
assert.equal(parsePartialLead(step1).errors.name, undefined);
assert.ok(isLeadId("3f2b8c1e-9a4d-4f6b-8c2d-1e2f3a4b5c6d"));
assert.ok(!isLeadId("1; drop table"));

console.log("lead.test: ok");
