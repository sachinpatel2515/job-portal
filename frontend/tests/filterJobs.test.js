
import test from "node:test";
import assert from "node:assert/strict";

import { filterJobs } from "../src/utils/filterJobs.js";
import { jobs } from "../src/data/jobs.js";

// Test 1: Return all jobs
test("returns all jobs without filters", () => {
  const result = filterJobs(jobs);

  assert.equal(result.length, jobs.length);
});

// Test 2: Search by job title
test("searches jobs by title", () => {
  const result = filterJobs(jobs, {
    keyword: "React Developer",
  });

  assert.ok(result.some((job) => job.id === 2));
});

// Test 3: Case-insensitive search
test("supports case-insensitive search", () => {
  const lower = filterJobs(jobs, {
    keyword: "react",
  });

  const upper = filterJobs(jobs, {
    keyword: "REACT",
  });

  assert.deepEqual(lower, upper);
});

// Test 4: Ignore extra spaces
test("ignores unnecessary search spaces", () => {
  const normal = filterJobs(jobs, {
    keyword: "React",
  });

  const spaced = filterJobs(jobs, {
    keyword: "   React   ",
  });

  assert.deepEqual(normal, spaced);
});

// Test 5: Search by skill
test("searches jobs by skill", () => {
  const result = filterJobs(jobs, {
    keyword: "Spring Boot",
  });

  assert.ok(result.some((job) => job.id === 1));
});

// Test 6: Search by company
test("searches jobs by company", () => {
  const result = filterJobs(jobs, {
    keyword: "TechNova",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].company, "TechNova");
});

// Test 7: Search by job type
test("searches internship jobs", () => {
  const result = filterJobs(jobs, {
    keyword: "Internship",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].type, "Internship");
});

// Test 8: Location filtering
test("filters jobs by location", () => {
  const result = filterJobs(jobs, {
    location: "Lucknow",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].location, "Lucknow");
});

// Test 9: Job type filtering
test("filters full-time jobs", () => {
  const result = filterJobs(jobs, {
    type: ["Full Time"],
  });

  assert.equal(result.length, 4);

  assert.ok(
    result.every((job) => job.type === "Full Time")
  );
});

// Test 10: Multiple selected job types
test("supports multiple selected job types", () => {
  const result = filterJobs(jobs, {
    type: ["Full Time", "Internship"],
  });

  assert.equal(result.length, 5);
});

// Test 11: Category filtering
test("filters jobs by category", () => {
  const result = filterJobs(jobs, {
    category: ["software-development"],
  });

  assert.equal(result.length, 5);
});

// Test 12: Combined filtering
test("combines keyword and location filters", () => {
  const result = filterJobs(jobs, {
    keyword: "Java",
    location: "Bengaluru",
    type: ["Full Time"],
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, 1);
});

// Test 13: Monthly stipend filtering
test("filters monthly stipend jobs", () => {
  const result = filterJobs(jobs, {
    salary: ["stipend"],
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].salaryPeriod, "month");
});

// Test 14: Annual salary filtering
test("filters annual salary above 10 LPA", () => {
  const result = filterJobs(jobs, {
    salary: ["above-10"],
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, 3);
});

// Test 15: No matching jobs
test("returns an empty array for unmatched searches", () => {
  const result = filterJobs(jobs, {
    keyword: "Nonexistent Job XYZ",
  });

  assert.deepEqual(result, []);
});

// Test 16: Empty input data
test("handles an empty jobs array", () => {
  assert.deepEqual(filterJobs([]), []);
});

// Test 17: Original data remains unchanged
test("does not mutate original jobs data", () => {
  const original = structuredClone(jobs);

  filterJobs(jobs, {
    keyword: "Java",
  });

  assert.deepEqual(jobs, original);
});
