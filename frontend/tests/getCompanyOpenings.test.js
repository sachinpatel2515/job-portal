
import test from "node:test";
import assert from "node:assert/strict";

import {
  getCompanyOpenings,
  sortCompanyOpenings,
} from "../src/utils/getCompanyOpenings.js";

import {
  companies,
} from "../src/data/companies.js";

import {
  jobs,
} from "../src/data/jobs.js";

test("returns jobs using company slug", () => {
  const result = getCompanyOpenings("technova");

  assert.ok(result.length > 0);

  assert.ok(
    result.every((job) => job.company === "TechNova")
  );
});

test("returns jobs using company name", () => {
  const result = getCompanyOpenings("TechNova");

  assert.ok(result.length > 0);

  assert.ok(
    result.every((job) => job.company === "TechNova")
  );
});

test("supports case-insensitive matching", () => {
  assert.deepEqual(
    getCompanyOpenings("TECHNOVA"),
    getCompanyOpenings("technova")
  );
});

test("handles surrounding whitespace", () => {
  assert.deepEqual(
    getCompanyOpenings("  technova  "),
    getCompanyOpenings("technova")
  );
});

test("returns only jobs belonging to WebCraft", () => {
  const result = getCompanyOpenings("webcraft");

  assert.ok(result.length > 0);

  assert.ok(
    result.every((job) => job.company === "WebCraft")
  );
});

test("returns correct jobs for every company", () => {
  companies.forEach((company) => {
    const result = getCompanyOpenings(company.slug);

    const expected = jobs.filter(
      (job) => job.company === company.name
    );

    assert.equal(result.length, expected.length);

    assert.ok(
      result.every(
        (job) => job.company === company.name
      )
    );
  });
});

test("returns empty array for unknown company", () => {
  assert.deepEqual(
    getCompanyOpenings("unknown-company"),
    []
  );
});

test("returns empty array for partial company name", () => {
  assert.deepEqual(
    getCompanyOpenings("Tech"),
    []
  );
});

test("handles empty identifier", () => {
  assert.deepEqual(
    getCompanyOpenings(""),
    []
  );
});

test("handles undefined identifier", () => {
  assert.deepEqual(
    getCompanyOpenings(),
    []
  );
});

test("handles null identifier", () => {
  assert.deepEqual(
    getCompanyOpenings(null),
    []
  );
});

test("does not mutate original jobs dataset", () => {
  const original = JSON.stringify(jobs);

  getCompanyOpenings("technova");

  assert.equal(
    JSON.stringify(jobs),
    original
  );
});

test("returns a new array for each call", () => {
  const first = getCompanyOpenings("technova");
  const second = getCompanyOpenings("technova");

  assert.notStrictEqual(first, second);

  assert.deepEqual(first, second);
});

test("returns job records with valid identifiers", () => {
  companies.forEach((company) => {
    const result = getCompanyOpenings(company.slug);

    result.forEach((job) => {
      assert.ok(Number.isInteger(job.id));
      assert.ok(job.id > 0);
      assert.ok(job.title);
    });
  });
});


test("sorts company openings newest first", () => {
  const fixture = [
    { id: 1, postedDate: "2026-12-10" },
    { id: 2, postedDate: "2026-12-18" },
    { id: 3, postedDate: "2026-12-15" },
  ];

  assert.deepEqual(
    sortCompanyOpenings(fixture).map(
      (job) => job.id
    ),
    [2, 3, 1]
  );
});

test("sorts equal posting dates by job ID", () => {
  const fixture = [
    { id: 3, postedDate: "2026-12-18" },
    { id: 1, postedDate: "2026-12-18" },
    { id: 2, postedDate: "2026-12-18" },
  ];

  assert.deepEqual(
    sortCompanyOpenings(fixture).map(
      (job) => job.id
    ),
    [1, 2, 3]
  );
});

test("places invalid posting dates last", () => {
  const fixture = [
    { id: 1, postedDate: "invalid" },
    { id: 2, postedDate: "2026-12-18" },
    { id: 3 },
  ];

  assert.deepEqual(
    sortCompanyOpenings(fixture).map(
      (job) => job.id
    ),
    [2, 1, 3]
  );
});

test("does not mutate the sorting fixture", () => {
  const fixture = [
    { id: 1, postedDate: "2026-12-10" },
    { id: 2, postedDate: "2026-12-18" },
  ];

  const original = JSON.stringify(fixture);

  sortCompanyOpenings(fixture);

  assert.equal(
    JSON.stringify(fixture),
    original
  );
});

test("handles empty job arrays", () => {
  assert.deepEqual(sortCompanyOpenings([]), []);
  assert.deepEqual(sortCompanyOpenings(), []);
});
