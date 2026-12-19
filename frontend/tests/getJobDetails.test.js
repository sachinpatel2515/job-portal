
import test from "node:test";
import assert from "node:assert/strict";

import { jobs } from "../src/data/jobs.js";
import { jobDetails } from "../src/data/jobDetails.js";

import { getJobDetails } from "../src/utils/getJobDetails.js";
import { formatDate } from "../src/utils/formatDate.js";

// 1. Valid numeric ID
test("retrieves job by numeric ID", () => {
  const job = getJobDetails(1);

  assert.equal(job.id, 1);
  assert.equal(job.title, "Java Backend Developer");
});

// 2. Valid string ID
test("retrieves job by string ID", () => {
  const job = getJobDetails("2");

  assert.equal(job.id, 2);
  assert.equal(job.title, "React Developer");
});

// 3. Base job information
test("preserves base job information", () => {
  const job = getJobDetails(1);

  assert.equal(job.company, "TechNova");
  assert.equal(job.location, "Bengaluru");
  assert.equal(job.type, "Full Time");
});

// 4. Extended job information
test("merges extended job information", () => {
  const job = getJobDetails(1);

  assert.ok(job.description);
  assert.ok(Array.isArray(job.responsibilities));
  assert.ok(Array.isArray(job.qualifications));
  assert.ok(Array.isArray(job.preferredSkills));
  assert.ok(Array.isArray(job.benefits));
});

// 5. All available job records
test("retrieves complete information for all jobs", () => {
  for (const record of jobs) {
    const job = getJobDetails(record.id);

    assert.ok(job);
    assert.equal(job.id, record.id);
    assert.ok(job.description);
    assert.ok(job.companyDescription);
    assert.ok(job.workMode);
  }
});

// 6. Unknown ID
test("returns null for unknown job ID", () => {
  assert.equal(getJobDetails(999), null);
});

// 7. Invalid string
test("returns null for non-numeric ID", () => {
  assert.equal(getJobDetails("abc"), null);
});

// 8. Zero ID
test("returns null for zero ID", () => {
  assert.equal(getJobDetails(0), null);
});

// 9. Negative ID
test("returns null for negative ID", () => {
  assert.equal(getJobDetails(-1), null);
});

// 10. Decimal ID
test("returns null for decimal ID", () => {
  assert.equal(getJobDetails(1.5), null);
});

// 11. Missing ID
test("returns null for missing ID", () => {
  assert.equal(getJobDetails(), null);
  assert.equal(getJobDetails(null), null);
  assert.equal(getJobDetails(""), null);
});

// 12. Original datasets
test("does not mutate original datasets", () => {
  const originalJobs = JSON.stringify(jobs);
  const originalDetails = JSON.stringify(jobDetails);

  getJobDetails(1);

  assert.equal(JSON.stringify(jobs), originalJobs);
  assert.equal(
    JSON.stringify(jobDetails),
    originalDetails
  );
});

// 13. Valid date
test("formats a valid posting date", () => {
  assert.equal(
    formatDate("2026-12-15"),
    "15 Dec 2026"
  );
});

// 14. Invalid date
test("handles invalid dates", () => {
  assert.equal(
    formatDate("invalid-date"),
    "Not specified"
  );
});

// 15. Missing date
test("handles missing dates", () => {
  assert.equal(formatDate(), "Not specified");
  assert.equal(formatDate(null), "Not specified");
  assert.equal(formatDate(""), "Not specified");
});
