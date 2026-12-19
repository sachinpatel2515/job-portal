
import test from "node:test";
import assert from "node:assert/strict";

import { jobs } from "../src/data/jobs.js";

import {
  countMatchingSkills,
  calculateSimilarityScore,
  getSimilarJobs,
} from "../src/utils/getSimilarJobs.js";

test("counts matching skills", () => {
  assert.equal(
    countMatchingSkills(
      ["Java", "MySQL"],
      ["Java", "React"]
    ),
    1
  );
});

test("matches skills case-insensitively", () => {
  assert.equal(
    countMatchingSkills(
      ["JAVA"],
      ["java"]
    ),
    1
  );
});

test("ignores duplicate skills", () => {
  assert.equal(
    countMatchingSkills(
      ["Java", "Java", "java"],
      ["Java", "Java"]
    ),
    1
  );
});

test("distinguishes Java from JavaScript", () => {
  assert.equal(
    countMatchingSkills(
      ["Java"],
      ["JavaScript"]
    ),
    0
  );
});

test("handles missing skill arrays", () => {
  assert.equal(
    countMatchingSkills(
      undefined,
      ["Java"]
    ),
    0
  );
});

test("calculates category similarity", () => {
  const first = {
    id: 1,
    category: "software-development",
  };

  const second = {
    id: 2,
    category: "software-development",
  };

  assert.equal(
    calculateSimilarityScore(first, second),
    40
  );
});

test("calculates combined similarity score", () => {
  const first = {
    id: 1,
    category: "software-development",
    skills: ["Java"],
    type: "Full Time",
    location: "Noida",
    experience: "Fresher",
    company: "TechNova",
  };

  const second = {
    ...first,
    id: 2,
  };

  assert.equal(
    calculateSimilarityScore(first, second),
    83
  );
});

test("returns zero for the same job", () => {
  assert.equal(
    calculateSimilarityScore(jobs[0], jobs[0]),
    0
  );
});

test("does not match missing properties", () => {
  assert.equal(
    calculateSimilarityScore(
      { id: 1 },
      { id: 2 }
    ),
    0
  );
});

test("excludes the current job", () => {
  const result = getSimilarJobs(jobs[0], jobs);

  assert.ok(
    result.every((job) => job.id !== jobs[0].id)
  );
});

test("ranks the most relevant job first", () => {
  const result = getSimilarJobs(jobs[0], jobs);

  assert.equal(result[0].id, 3);
});

test("limits recommendation count", () => {
  const result = getSimilarJobs(jobs[0], jobs, 2);

  assert.equal(result.length, 2);
});

test("returns empty array for invalid limit", () => {
  assert.deepEqual(
    getSimilarJobs(jobs[0], jobs, 0),
    []
  );
});

test("returns empty array for missing current job", () => {
  assert.deepEqual(
    getSimilarJobs(null, jobs),
    []
  );
});

test("returns empty array for empty job dataset", () => {
  assert.deepEqual(
    getSimilarJobs(jobs[0], []),
    []
  );
});

test("excludes unrelated jobs", () => {
  const result = getSimilarJobs(
    { id: 1, category: "software-development" },
    [{ id: 2, category: "finance-accounting" }]
  );

  assert.deepEqual(result, []);
});

test("prefers newer jobs when scores are equal", () => {
  const current = {
    id: 1,
    category: "software-development",
  };

  const candidates = [
    {
      id: 2,
      category: "software-development",
      postedDate: "2026-12-10",
    },
    {
      id: 3,
      category: "software-development",
      postedDate: "2026-12-18",
    },
  ];

  const result = getSimilarJobs(
    current,
    candidates
  );

  assert.equal(result[0].id, 3);
});

test("does not mutate original job dataset", () => {
  const original = JSON.stringify(jobs);

  getSimilarJobs(jobs[0], jobs);

  assert.equal(
    JSON.stringify(jobs),
    original
  );
});
