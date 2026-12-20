
import test from "node:test";
import assert from "node:assert/strict";

import {
  REGISTRATION_ROLES,
  isValidRegistrationRole,
  normalizeRegistrationRole,
} from "../src/utils/registrationRole.js";

test("provides required registration roles", () => {
  assert.deepEqual(REGISTRATION_ROLES, {
    JOB_SEEKER: "jobseeker",
    EMPLOYER: "employer",
  });
});

test("accepts job seeker role", () => {
  assert.equal(
    isValidRegistrationRole("jobseeker"),
    true
  );
});

test("accepts employer role", () => {
  assert.equal(
    isValidRegistrationRole("employer"),
    true
  );
});

test("rejects admin role", () => {
  assert.equal(
    isValidRegistrationRole("admin"),
    false
  );
});

test("rejects unknown roles", () => {
  assert.equal(
    isValidRegistrationRole("unknown"),
    false
  );
});

test("rejects missing role values", () => {
  for (const value of [
    null,
    undefined,
    "",
  ]) {
    assert.equal(
      isValidRegistrationRole(value),
      false
    );
  }
});

test("normalizes job seeker role", () => {
  assert.equal(
    normalizeRegistrationRole("jobseeker"),
    "jobseeker"
  );
});

test("normalizes employer role", () => {
  assert.equal(
    normalizeRegistrationRole("employer"),
    "employer"
  );
});

test("normalizes uppercase roles", () => {
  assert.equal(
    normalizeRegistrationRole("EMPLOYER"),
    "employer"
  );
});

test("removes surrounding role whitespace", () => {
  assert.equal(
    normalizeRegistrationRole(" employer "),
    "employer"
  );
});

test("defaults unknown roles to job seeker", () => {
  assert.equal(
    normalizeRegistrationRole("unknown"),
    "jobseeker"
  );
});

test("defaults admin role to job seeker", () => {
  assert.equal(
    normalizeRegistrationRole("admin"),
    "jobseeker"
  );
});

test("handles missing role values", () => {
  for (const value of [
    null,
    undefined,
    "",
  ]) {
    assert.equal(
      normalizeRegistrationRole(value),
      "jobseeker"
    );
  }
});

test("handles invalid role data types", () => {
  for (const value of [
    123,
    true,
    {},
    [],
  ]) {
    assert.equal(
      normalizeRegistrationRole(value),
      "jobseeker"
    );
  }
});

test("registration roles are immutable", () => {
  assert.equal(
    Object.isFrozen(REGISTRATION_ROLES),
    true
  );
});
