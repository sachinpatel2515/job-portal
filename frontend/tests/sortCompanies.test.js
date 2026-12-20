
import test from "node:test";
import assert from "node:assert/strict";

import {
  sortCompanies,
  companySortOptions,
} from "../src/utils/sortCompanies.js";

import { companies } from "../src/data/companies.js";

// 1. Sort company names A-Z
test("sorts company names from A to Z", () => {
  const result = sortCompanies(companies, "name-asc");

  assert.deepEqual(
    result.map((company) => company.name),
    [
      "CodeSphere",
      "DataBridge",
      "DevLaunch",
      "PixelStudio",
      "TechNova",
      "WebCraft",
    ]
  );
});

// 2. Sort company names Z-A
test("sorts company names from Z to A", () => {
  const result = sortCompanies(companies, "name-desc");

  assert.deepEqual(
    result.map((company) => company.name),
    [
      "WebCraft",
      "TechNova",
      "PixelStudio",
      "DevLaunch",
      "DataBridge",
      "CodeSphere",
    ]
  );
});

// 3. Default sorting
test("defaults to alphabetical sorting", () => {
  assert.deepEqual(
    sortCompanies(companies),
    sortCompanies(companies, "name-asc")
  );
});

// 4. Invalid sorting option
test("handles invalid sorting options", () => {
  assert.deepEqual(
    sortCompanies(companies, "invalid"),
    sortCompanies(companies, "name-asc")
  );
});

// 5. Recently founded companies
test("sorts recently founded companies first", () => {
  const result = sortCompanies(
    companies,
    "founded-desc"
  );

  assert.equal(result[0].name, "DevLaunch");
  assert.equal(result.at(-1).name, "CodeSphere");
});

// 6. Oldest founded companies
test("sorts oldest founded companies first", () => {
  const result = sortCompanies(
    companies,
    "founded-asc"
  );

  assert.equal(result[0].name, "CodeSphere");
  assert.equal(result.at(-1).name, "DevLaunch");
});

// 7. Most job listings
test("sorts companies with most jobs first", () => {
  const sampleCompanies = [
    { name: "Alpha", slug: "alpha" },
    { name: "Beta", slug: "beta" },
    { name: "Gamma", slug: "gamma" },
  ];

  const counts = {
    alpha: 2,
    beta: 5,
    gamma: 1,
  };

  const result = sortCompanies(
    sampleCompanies,
    "jobs-desc",
    (slug) => counts[slug]
  );

  assert.deepEqual(
    result.map((company) => company.name),
    ["Beta", "Alpha", "Gamma"]
  );
});

// 8. Fewest job listings
test("sorts companies with fewest jobs first", () => {
  const sampleCompanies = [
    { name: "Alpha", slug: "alpha" },
    { name: "Beta", slug: "beta" },
    { name: "Gamma", slug: "gamma" },
  ];

  const counts = {
    alpha: 2,
    beta: 5,
    gamma: 1,
  };

  const result = sortCompanies(
    sampleCompanies,
    "jobs-asc",
    (slug) => counts[slug]
  );

  assert.deepEqual(
    result.map((company) => company.name),
    ["Gamma", "Alpha", "Beta"]
  );
});

// 9. Empty company dataset
test("handles an empty company array", () => {
  assert.deepEqual(sortCompanies([]), []);
});

// 10. Missing company dataset
test("handles missing company data", () => {
  assert.deepEqual(sortCompanies(), []);
});

// 11. Prevent mutation
test("does not mutate original company data", () => {
  const original = JSON.stringify(companies);

  sortCompanies(companies, "name-desc");

  assert.equal(
    JSON.stringify(companies),
    original
  );
});

// 12. New array reference
test("returns a new array reference", () => {
  const result = sortCompanies(companies);

  assert.notStrictEqual(result, companies);
});

// 13. Missing founding years
test("places missing founding years last", () => {
  const sampleCompanies = [
    { name: "Alpha", founded: null },
    { name: "Beta", founded: 2020 },
    { name: "Gamma", founded: 2015 },
  ];

  const ascending = sortCompanies(
    sampleCompanies,
    "founded-asc"
  );

  const descending = sortCompanies(
    sampleCompanies,
    "founded-desc"
  );

  assert.equal(ascending.at(-1).name, "Alpha");
  assert.equal(descending.at(-1).name, "Alpha");
});

// 14. Validate sorting options
test("provides all required company sorting options", () => {
  assert.deepEqual(
    companySortOptions.map((option) => option.value),
    [
      "name-asc",
      "name-desc",
      "jobs-desc",
      "jobs-asc",
      "founded-desc",
      "founded-asc",
    ]
  );
});
