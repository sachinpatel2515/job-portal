
import test from "node:test";
import assert from "node:assert/strict";

import {
  filterCompanies,
} from "../src/utils/filterCompanies.js";

import {
  companies,
} from "../src/data/companies.js";

test("returns all companies without filters", () => {

  assert.equal(
    filterCompanies(companies).length,
    6
  );

});

test("filters by company name", () => {

  const result = filterCompanies(companies, {
    keyword: "TechNova",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].name, "TechNova");

});

test("keyword search is case insensitive", () => {

  const result = filterCompanies(companies, {
    keyword: "TECHNOVA",
  });

  assert.equal(result.length, 1);

});

test("ignores extra spaces in keyword", () => {

  const result = filterCompanies(companies, {
    keyword: "   TechNova   ",
  });

  assert.equal(result.length, 1);

});

test("supports partial company name search", () => {

  const result = filterCompanies(companies, {
    keyword: "TechNov",
  });

  assert.equal(result[0].name, "TechNova");

});

test("searches company industry", () => {

  const result = filterCompanies(companies, {
    keyword: "Information Technology",
  });

  assert.ok(
    result.some(
      (company) => company.name === "TechNova"
    )
  );

});

test("searches company description", () => {

  const records = [
    {
      id: 1,
      name: "Example",
      description: "Enterprise cloud solutions",
    },
  ];

  const result = filterCompanies(records, {
    keyword: "cloud solutions",
  });

  assert.equal(result.length, 1);

});

test("all keyword words must match", () => {

  const result = filterCompanies(companies, {
    keyword: "TechNova nonexistentkeyword",
  });

  assert.equal(result.length, 0);

});

test("filters by location", () => {

  const result = filterCompanies(companies, {
    location: "Bengaluru",
  });

  assert.equal(result.length, 2);

});

test("location search is case insensitive", () => {

  const result = filterCompanies(companies, {
    location: "lucknow",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].name, "DevLaunch");

});

test("filters by industry", () => {

  const result = filterCompanies(companies, {
    industry: ["Software Development"],
  });

  assert.equal(result.length, 2);

});

test("supports multiple industry selections", () => {

  const result = filterCompanies(companies, {
    industry: [
      "Software Development",
      "Web Development",
    ],
  });

  assert.equal(result.length, 3);

});

test("filters by headquarters selection", () => {

  const result = filterCompanies(companies, {
    city: ["Bengaluru, India"],
  });

  assert.equal(result.length, 2);

});

test("filters by employee size", () => {

  const result = filterCompanies(companies, {
    size: ["11 - 50 Employees"],
  });

  assert.equal(result.length, 3);

});

test("combines different filter groups", () => {

  const result = filterCompanies(companies, {
    industry: ["Software Development"],
    city: ["Bengaluru, India"],
    size: ["201 - 500 Employees"],
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].name, "CodeSphere");

});

test("returns empty array for unmatched search", () => {

  const result = filterCompanies(companies, {
    keyword: "nonexistentcompany123",
  });

  assert.deepEqual(result, []);

});

test("handles empty company dataset", () => {

  assert.deepEqual(
    filterCompanies([], {
      keyword: "TechNova",
    }),
    []
  );

});

test("does not mutate original company dataset", () => {

  const original = JSON.stringify(companies);

  filterCompanies(companies, {
    industry: ["Software Development"],
  });

  assert.equal(
    JSON.stringify(companies),
    original
  );

});
