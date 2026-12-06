// Run: node src/lib/lead.test.ts
import assert from "node:assert/strict";
import { parseLead } from "./lead.ts";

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

console.log("lead.test: ok");
