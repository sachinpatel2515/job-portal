
import test from "node:test";
import assert from "node:assert/strict";

import { getCompanyProfile } from "../src/utils/getCompanyProfile.js";
import { companies } from "../src/data/companies.js";

// 1. Find by slug
test("retrieves company profile by slug", () => {
  const profile = getCompanyProfile("technova");

  assert.equal(profile.name, "TechNova");
});

// 2. Find by name
test("retrieves company profile by name", () => {
  const profile = getCompanyProfile("TechNova");

  assert.equal(profile.slug, "technova");
});

// 3. Case-insensitive matching
test("supports case-insensitive identifiers", () => {
  assert.equal(
    getCompanyProfile("TECHNOVA").name,
    "TechNova"
  );
});

// 4. Whitespace handling
test("handles extra whitespace", () => {
  assert.equal(
    getCompanyProfile("  technova  ").name,
    "TechNova"
  );
});

// 5. Extended company information
test("includes extended company information", () => {
  const profile = getCompanyProfile("technova");

  assert.ok(profile.about);
  assert.ok(profile.mission);
  assert.ok(profile.vision);
});

// 6. Culture and benefits
test("includes company culture and benefits", () => {
  const profile = getCompanyProfile("technova");

  assert.ok(profile.culture.length > 0);
  assert.ok(profile.benefits.length > 0);
});

// 7. Technologies
test("includes company technologies", () => {
  const profile = getCompanyProfile("technova");

  assert.ok(profile.technologies.includes("Java"));
});

// 8. Specialties
test("includes company specialties", () => {
  const profile = getCompanyProfile("technova");

  assert.ok(profile.specialties.length > 0);
});

// 9. Job openings
test("includes company job openings", () => {
  const profile = getCompanyProfile("technova");

  assert.equal(profile.openJobs.length, 1);
  assert.equal(profile.openJobs[0].company, "TechNova");
});

// 10. Job count
test("calculates the correct job count", () => {
  const profile = getCompanyProfile("technova");

  assert.equal(profile.jobCount, profile.openJobs.length);
});

// 11. Invalid company
test("returns null for unknown companies", () => {
  assert.equal(
    getCompanyProfile("unknown-company"),
    null
  );
});

// 12. Missing identifier
test("returns null for missing identifiers", () => {
  assert.equal(getCompanyProfile(), null);
  assert.equal(getCompanyProfile(null), null);
  assert.equal(getCompanyProfile(""), null);
});

// 13. All company profiles
test("provides complete profiles for all companies", () => {
  for (const company of companies) {
    const profile = getCompanyProfile(company.slug);

    assert.ok(profile);
    assert.ok(profile.about);
    assert.ok(profile.mission);
    assert.ok(profile.vision);
    assert.ok(profile.technologies.length > 0);
    assert.ok(Array.isArray(profile.openJobs));
  }
});

// 14. Prevent mutation
test("does not mutate original company data", () => {
  const original = JSON.stringify(companies);

  getCompanyProfile("technova");

  assert.equal(JSON.stringify(companies), original);
});
