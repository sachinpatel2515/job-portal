
import test from "node:test";
import assert from "node:assert/strict";

import {
  PASSWORD_POLICY,
  getPasswordRequirements,
  isPasswordValid,
  getPasswordStrength,
  doPasswordsMatch,
} from "../src/utils/passwordStrength.js";

// Password Policy

test("defines minimum password length", () => {
  assert.equal(PASSWORD_POLICY.MIN_LENGTH, 15);
});

test("defines maximum password length", () => {
  assert.equal(PASSWORD_POLICY.MAX_LENGTH, 128);
});

test("password policy is immutable", () => {
  assert.equal(
    Object.isFrozen(PASSWORD_POLICY),
    true
  );
});

// Requirements

test("detects minimum password length", () => {
  assert.equal(
    getPasswordRequirements("a".repeat(15)).minLength,
    true
  );
});

test("detects short password", () => {
  assert.equal(
    getPasswordRequirements("abc").minLength,
    false
  );
});

test("detects excessive password length", () => {
  assert.equal(
    getPasswordRequirements("a".repeat(129)).maxLength,
    false
  );
});

test("detects uppercase characters", () => {
  assert.equal(
    getPasswordRequirements("Demo").uppercase,
    true
  );
});

test("detects lowercase characters", () => {
  assert.equal(
    getPasswordRequirements("Demo").lowercase,
    true
  );
});

test("detects numeric characters", () => {
  assert.equal(
    getPasswordRequirements("Demo123").number,
    true
  );
});

test("detects special characters", () => {
  assert.equal(
    getPasswordRequirements("Demo@123").specialCharacter,
    true
  );
});

test("does not count spaces as special characters", () => {
  assert.equal(
    getPasswordRequirements("Demo User").specialCharacter,
    false
  );
});

test("detects whitespace-only passwords", () => {
  assert.equal(
    getPasswordRequirements("   ").notBlank,
    false
  );
});

test("handles missing password values", () => {
  const result = getPasswordRequirements(null);

  assert.equal(result.minLength, false);
  assert.equal(result.notBlank, false);
});

test("counts Unicode code points", () => {
  assert.equal(
    getPasswordRequirements("😀".repeat(15)).minLength,
    true
  );
});

// Password Validity

test("accepts valid long password", () => {
  assert.equal(
    isPasswordValid("DemoPassword@12345"),
    true
  );
});

test("accepts long passphrase", () => {
  assert.equal(
    isPasswordValid("river garden mountain"),
    true
  );
});

test("rejects empty password", () => {
  assert.equal(isPasswordValid(""), false);
});

test("rejects short password", () => {
  assert.equal(isPasswordValid("Demo123"), false);
});

test("rejects whitespace-only password", () => {
  assert.equal(
    isPasswordValid(" ".repeat(20)),
    false
  );
});

test("accepts maximum permitted length", () => {
  assert.equal(
    isPasswordValid("a".repeat(128)),
    true
  );
});

test("rejects excessive password length", () => {
  assert.equal(
    isPasswordValid("a".repeat(129)),
    false
  );
});

test("rejects non-string password", () => {
  assert.equal(isPasswordValid(123456), false);
});

// Strength Calculation

test("returns empty password strength", () => {
  assert.equal(
    getPasswordStrength("").score,
    0
  );
});

test("returns weak password strength", () => {
  assert.equal(
    getPasswordStrength("abc").level,
    "weak"
  );
});

test("returns fair password strength", () => {
  assert.equal(
    getPasswordStrength("river garden sky").level,
    "fair"
  );
});

test("returns good password strength", () => {
  assert.equal(
    getPasswordStrength("DemoPassword@12345").level,
    "good"
  );
});

test("returns strong password strength", () => {
  assert.equal(
    getPasswordStrength("RiverGardenMountain@2026").level,
    "strong"
  );
});

test("handles invalid strength input", () => {
  assert.equal(
    getPasswordStrength(null).score,
    0
  );
});

test("strength score never exceeds four", () => {
  assert.equal(
    getPasswordStrength("Demo@12345".repeat(5)).score,
    4
  );
});

// Password Matching

test("accepts matching passwords", () => {
  assert.equal(
    doPasswordsMatch("DemoPassword", "DemoPassword"),
    true
  );
});

test("rejects mismatched passwords", () => {
  assert.equal(
    doPasswordsMatch("Password1", "Password2"),
    false
  );
});

test("rejects two empty passwords", () => {
  assert.equal(
    doPasswordsMatch("", ""),
    false
  );
});

test("password matching is case-sensitive", () => {
  assert.equal(
    doPasswordsMatch("Password", "password"),
    false
  );
});

test("preserves password whitespace during matching", () => {
  assert.equal(
    doPasswordsMatch(" Password ", "Password"),
    false
  );
});

test("rejects missing confirmation", () => {
  assert.equal(
    doPasswordsMatch("Password", null),
    false
  );
});

test("rejects non-string matching values", () => {
  assert.equal(
    doPasswordsMatch(12345, 12345),
    false
  );
});
