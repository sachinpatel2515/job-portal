
import test from "node:test";
import assert from "node:assert/strict";

import {
  getCompanyShareUrl,
} from "../src/utils/shareCompany.js";

const origin = "https://example.com";

test("generates a company profile URL", () => {
  assert.equal(
    getCompanyShareUrl("technova", origin),
    "https://example.com/companies/technova"
  );
});

test("supports different company slugs", () => {
  assert.equal(
    getCompanyShareUrl("webcraft", origin),
    "https://example.com/companies/webcraft"
  );
});

test("supports localhost development origin", () => {
  assert.equal(
    getCompanyShareUrl(
      "technova",
      "http://localhost:5173"
    ),
    "http://localhost:5173/companies/technova"
  );
});

test("removes surrounding slug whitespace", () => {
  assert.equal(
    getCompanyShareUrl("  technova  ", origin),
    "https://example.com/companies/technova"
  );
});

test("encodes special characters", () => {
  assert.equal(
    getCompanyShareUrl("sample company", origin),
    "https://example.com/companies/sample%20company"
  );
});

test("rejects empty slugs", () => {
  assert.throws(
    () => getCompanyShareUrl("", origin),
    /Invalid company slug/
  );
});

test("rejects whitespace-only slugs", () => {
  assert.throws(
    () => getCompanyShareUrl("   ", origin),
    /Invalid company slug/
  );
});

test("rejects non-string slugs", () => {
  assert.throws(
    () => getCompanyShareUrl(null, origin),
    /Invalid company slug/
  );

  assert.throws(
    () => getCompanyShareUrl(123, origin),
    /Invalid company slug/
  );
});
