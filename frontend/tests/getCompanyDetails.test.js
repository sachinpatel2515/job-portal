
import test from "node:test";
import assert from "node:assert/strict";

import {
  getCompanyDetails,
  getCompanyJobs,
  getCompanyJobCount,
} from "../src/utils/getCompanyDetails.js";

test("finds a company by name", () => {
  const company = getCompanyDetails("TechNova");

  assert.equal(company.id, 1);
  assert.equal(company.name, "TechNova");
});

test("finds a company by slug", () => {
  const company = getCompanyDetails("webcraft");

  assert.equal(company.name, "WebCraft");
});

test("matches company names case-insensitively", () => {
  const company = getCompanyDetails("TECHNOVA");

  assert.equal(company.name, "TechNova");
});

test("handles extra whitespace", () => {
  const company = getCompanyDetails("  TechNova  ");

  assert.equal(company.name, "TechNova");
});

test("returns null for unknown companies", () => {
  assert.equal(getCompanyDetails("Unknown"), null);
});

test("returns null for empty input", () => {
  assert.equal(getCompanyDetails(""), null);
  assert.equal(getCompanyDetails(null), null);
});

test("retrieves jobs belonging to a company", () => {
  const result = getCompanyJobs("TechNova");

  assert.equal(result.length, 1);
  assert.equal(result[0].id, 1);
});

test("returns an empty array for unknown companies", () => {
  assert.deepEqual(getCompanyJobs("Unknown"), []);
});

test("calculates the company job count", () => {
  assert.equal(getCompanyJobCount("TechNova"), 1);
});

test("returns zero job count for unknown companies", () => {
  assert.equal(getCompanyJobCount("Unknown"), 0);
});
