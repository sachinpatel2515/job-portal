
import test from "node:test";
import assert from "node:assert/strict";

import { sortJobs } from "../src/utils/sortJobs.js";
import { jobs } from "../src/data/jobs.js";

// Test 1: Newest jobs first
test("sorts newest jobs first", () => {
  const result = sortJobs(jobs, "newest");

  for (let i = 1; i < result.length; i++) {
    assert.ok(
      Date.parse(result[i - 1].postedDate) >=
      Date.parse(result[i].postedDate)
    );
  }
});

// Test 2: Oldest jobs first
test("sorts oldest jobs first", () => {
  const result = sortJobs(jobs, "oldest");

  for (let i = 1; i < result.length; i++) {
    assert.ok(
      Date.parse(result[i - 1].postedDate) <=
      Date.parse(result[i].postedDate)
    );
  }
});

// Helper for salary comparisons
const annualSalary = (job) => {
  return job.salaryPeriod === "month"
    ? job.salaryMin * 12
    : job.salaryMin;
};

// Test 3: Highest salary first
test("sorts salary from high to low", () => {
  const result = sortJobs(jobs, "salary-high");

  for (let i = 1; i < result.length; i++) {
    assert.ok(
      annualSalary(result[i - 1]) >=
      annualSalary(result[i])
    );
  }
});

// Test 4: Lowest salary first
test("sorts salary from low to high", () => {
  const result = sortJobs(jobs, "salary-low");

  for (let i = 1; i < result.length; i++) {
    assert.ok(
      annualSalary(result[i - 1]) <=
      annualSalary(result[i])
    );
  }
});

// Test 5: Alphabetical sorting
test("sorts job titles from A to Z", () => {
  const result = sortJobs(jobs, "title-asc");

  for (let i = 1; i < result.length; i++) {
    assert.ok(
      result[i - 1].title.localeCompare(
        result[i].title
      ) <= 0
    );
  }
});

// Test 6: Reverse alphabetical sorting
test("sorts job titles from Z to A", () => {
  const result = sortJobs(jobs, "title-desc");

  for (let i = 1; i < result.length; i++) {
    assert.ok(
      result[i - 1].title.localeCompare(
        result[i].title
      ) >= 0
    );
  }
});

// Test 7: Default sorting
test("defaults to newest jobs first", () => {
  assert.deepEqual(
    sortJobs(jobs),
    sortJobs(jobs, "newest")
  );
});

// Test 8: Invalid sorting option
test("handles an invalid sorting option", () => {
  assert.deepEqual(
    sortJobs(jobs, "invalid"),
    sortJobs(jobs, "newest")
  );
});

// Test 9: Empty jobs array
test("handles an empty jobs array", () => {
  assert.deepEqual(sortJobs([]), []);
});

// Test 10: Original data remains unchanged
test("does not mutate original jobs data", () => {
  const original = structuredClone(jobs);

  sortJobs(jobs, "salary-high");

  assert.deepEqual(jobs, original);
});

// Test 11: Return a new array
test("returns a new array reference", () => {
  const result = sortJobs(jobs);

  assert.notEqual(result, jobs);
});

// Test 12: Missing salary appears last
test("places missing salary values last", () => {
  const sample = [
    {
      id: 1,
      salaryMin: 500000,
      salaryPeriod: "year",
    },
    {
      id: 2,
      salaryMin: null,
      salaryPeriod: "year",
    },
    {
      id: 3,
      salaryMin: 800000,
      salaryPeriod: "year",
    },
  ];

  const high = sortJobs(sample, "salary-high");
  const low = sortJobs(sample, "salary-low");

  assert.equal(high.at(-1).id, 2);
  assert.equal(low.at(-1).id, 2);
});
