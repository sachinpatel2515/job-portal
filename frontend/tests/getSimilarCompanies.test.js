
import test from "node:test";
import assert from "node:assert/strict";

import {
  getSimilarCompanies,
  calculateCompanySimilarity,
} from "../src/utils/getSimilarCompanies.js";

import {
  companies,
} from "../src/data/companies.js";

import {
  getCompanyProfile,
} from "../src/utils/getCompanyProfile.js";

test("returns recommendations for a valid company", () => {
  const result = getSimilarCompanies("technova");

  assert.ok(result.length > 0);
});

test("excludes the current company", () => {
  const result = getSimilarCompanies("technova");

  assert.ok(
    result.every(
      (company) => company.slug !== "technova"
    )
  );
});

test("supports company name and slug", () => {
  assert.deepEqual(
    getSimilarCompanies("TechNova"),
    getSimilarCompanies("technova")
  );
});

test("supports case-insensitive identifiers", () => {
  assert.deepEqual(
    getSimilarCompanies("TECHNOVA"),
    getSimilarCompanies("technova")
  );
});

test("returns a maximum of four companies by default", () => {
  assert.ok(
    getSimilarCompanies("technova").length <= 4
  );
});

test("supports a custom recommendation limit", () => {
  assert.equal(
    getSimilarCompanies("technova", 1).length,
    1
  );
});

test("returns empty array for unknown company", () => {
  assert.deepEqual(
    getSimilarCompanies("unknown"),
    []
  );
});

test("handles missing identifiers", () => {
  assert.deepEqual(getSimilarCompanies(), []);
  assert.deepEqual(getSimilarCompanies(null), []);
  assert.deepEqual(getSimilarCompanies(""), []);
});

test("handles invalid recommendation limits", () => {
  for (const limit of [0, -1, 1.5, NaN, Infinity]) {
    assert.deepEqual(
      getSimilarCompanies("technova", limit),
      []
    );
  }
});

test("does not mutate original company data", () => {
  const original = JSON.stringify(companies);

  getSimilarCompanies("technova");

  assert.equal(
    JSON.stringify(companies),
    original
  );
});

test("does not return duplicate companies", () => {
  const result = getSimilarCompanies("technova");

  const slugs = result.map(
    (company) => company.slug
  );

  assert.equal(
    new Set(slugs).size,
    slugs.length
  );
});

test("calculates same-industry score", () => {
  assert.equal(
    calculateCompanySimilarity(
      { industry: "Software" },
      { industry: "software" }
    ),
    40
  );
});

test("calculates technology matching score", () => {
  assert.equal(
    calculateCompanySimilarity(
      { technologies: ["Java", "React"] },
      { technologies: ["java", "React"] }
    ),
    30
  );
});

test("does not count duplicate technologies twice", () => {
  assert.equal(
    calculateCompanySimilarity(
      { technologies: ["Java", "Java"] },
      { technologies: ["Java"] }
    ),
    15
  );
});

test("calculates matching specialties score", () => {
  assert.equal(
    calculateCompanySimilarity(
      { specialties: ["API Development"] },
      { specialties: ["api development"] }
    ),
    10
  );
});

test("calculates headquarters and size scores", () => {
  assert.equal(
    calculateCompanySimilarity(
      {
        headquarters: "Lucknow",
        size: "11 - 50 Employees",
      },
      {
        headquarters: "Lucknow",
        size: "11 - 50 Employees",
      }
    ),
    15
  );
});

test("returns zero for unrelated companies", () => {
  assert.equal(
    calculateCompanySimilarity(
      { industry: "Software" },
      { industry: "Finance" }
    ),
    0
  );
});

test("handles missing profile objects", () => {
  assert.equal(
    calculateCompanySimilarity(null, {}),
    0
  );
});

test("does not award points for missing fields", () => {
  assert.equal(
    calculateCompanySimilarity({}, {}),
    0
  );
});

test("recommendations are sorted by similarity score", () => {
  const current = getCompanyProfile("technova");

  const result = getSimilarCompanies("technova");

  const scores = result.map((company) =>
    calculateCompanySimilarity(
      current,
      getCompanyProfile(company.slug)
    )
  );

  assert.deepEqual(
    scores,
    [...scores].sort((a, b) => b - a)
  );
});


test("handles null technology arrays", () => {
  assert.equal(
    calculateCompanySimilarity(
      { technologies: null },
      { technologies: ["Java"] }
    ),
    0
  );
});

test("handles null specialty arrays", () => {
  assert.equal(
    calculateCompanySimilarity(
      { specialties: null },
      { specialties: ["Backend Development"] }
    ),
    0
  );
});

test("handles invalid technology data types", () => {
  assert.equal(
    calculateCompanySimilarity(
      { technologies: "Java" },
      { technologies: ["Java"] }
    ),
    0
  );
});

test("ignores invalid technology entries", () => {
  assert.equal(
    calculateCompanySimilarity(
      {
        technologies: [
          null,
          undefined,
          123,
          "",
          "Java",
        ],
      },
      {
        technologies: ["Java"],
      }
    ),
    15
  );
});

test("combines all similarity criteria correctly", () => {
  const first = {
    industry: "Software",
    technologies: ["Java", "React"],
    specialties: ["API Development"],
    headquarters: "Lucknow",
    size: "11 - 50 Employees",
  };

  const second = {
    industry: "Software",
    technologies: ["Java", "React"],
    specialties: ["API Development"],
    headquarters: "Lucknow",
    size: "11 - 50 Employees",
  };

  assert.equal(
    calculateCompanySimilarity(first, second),
    95
  );
});
