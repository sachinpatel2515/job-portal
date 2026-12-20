
import test from "node:test";
import assert from "node:assert/strict";

import {
  validateEmail,
  validateLoginPassword,
  validateLoginField,
  validateLoginForm,
  hasValidationErrors,
} from "../src/utils/authValidation.js";

// Email Validation Tests

test("accepts a valid email address", () => {
  assert.equal(
    validateEmail("demo@example.com"),
    ""
  );
});

test("rejects an empty email address", () => {
  assert.equal(
    validateEmail(""),
    "Email address is required."
  );
});

test("rejects whitespace-only email", () => {
  assert.equal(
    validateEmail("   "),
    "Email address is required."
  );
});

test("handles missing email values", () => {
  for (const value of [null, undefined, 123]) {
    assert.equal(
      validateEmail(value),
      "Email address is required."
    );
  }
});

test("rejects email without an at symbol", () => {
  assert.equal(
    validateEmail("invalid-email"),
    "Please enter a valid email address."
  );
});

test("rejects missing email local part", () => {
  assert.equal(
    validateEmail("@example.com"),
    "Please enter a valid email address."
  );
});

test("rejects missing email domain", () => {
  assert.equal(
    validateEmail("demo@"),
    "Please enter a valid email address."
  );
});

test("rejects email without domain suffix", () => {
  assert.equal(
    validateEmail("demo@example"),
    "Please enter a valid email address."
  );
});

test("rejects internal whitespace", () => {
  assert.equal(
    validateEmail("demo user@example.com"),
    "Please enter a valid email address."
  );
});

test("accepts surrounding email whitespace", () => {
  assert.equal(
    validateEmail("  demo@example.com  "),
    ""
  );
});

test("accepts uppercase email characters", () => {
  assert.equal(
    validateEmail("DEMO@EXAMPLE.COM"),
    ""
  );
});

test("accepts plus-addressed emails", () => {
  assert.equal(
    validateEmail("demo+jobs@example.com"),
    ""
  );
});

test("accepts multi-part domain suffixes", () => {
  assert.equal(
    validateEmail("demo@example.co.in"),
    ""
  );
});

test("rejects excessively long email", () => {
  const email =
    "a".repeat(255) + "@example.com";

  assert.equal(
    validateEmail(email),
    "Email address is too long."
  );
});

// Password Validation Tests

test("accepts a non-empty password", () => {
  assert.equal(
    validateLoginPassword("Demo@12345"),
    ""
  );
});

test("rejects an empty password", () => {
  assert.equal(
    validateLoginPassword(""),
    "Password is required."
  );
});

test("handles missing password values", () => {
  for (const value of [null, undefined, 123]) {
    assert.equal(
      validateLoginPassword(value),
      "Password is required."
    );
  }
});

test("does not enforce registration password rules", () => {
  assert.equal(
    validateLoginPassword("abc"),
    ""
  );
});

test("preserves passwords containing whitespace", () => {
  assert.equal(
    validateLoginPassword(" abc "),
    ""
  );
});

test("does not trim whitespace-only passwords", () => {
  assert.equal(
    validateLoginPassword("   "),
    ""
  );
});

// Individual Field Validation Tests

test("validates the email field", () => {
  assert.equal(
    validateLoginField("email", ""),
    "Email address is required."
  );
});

test("validates the password field", () => {
  assert.equal(
    validateLoginField("password", ""),
    "Password is required."
  );
});

test("ignores unknown field names", () => {
  assert.equal(
    validateLoginField("unknown", ""),
    ""
  );
});

// Complete Form Validation Tests

test("returns no errors for valid login data", () => {
  assert.deepEqual(
    validateLoginForm({
      email: "demo@example.com",
      password: "Demo@12345",
    }),
    {}
  );
});

test("returns errors for both empty fields", () => {
  assert.deepEqual(
    validateLoginForm({
      email: "",
      password: "",
    }),
    {
      email: "Email address is required.",
      password: "Password is required.",
    }
  );
});

test("returns only the email error", () => {
  assert.deepEqual(
    validateLoginForm({
      email: "invalid-email",
      password: "Demo@12345",
    }),
    {
      email: "Please enter a valid email address.",
    }
  );
});

test("returns only the password error", () => {
  assert.deepEqual(
    validateLoginForm({
      email: "demo@example.com",
      password: "",
    }),
    {
      password: "Password is required.",
    }
  );
});

test("handles missing form data", () => {
  const errors = validateLoginForm();

  assert.equal(Object.keys(errors).length, 2);
});

test("handles null form data", () => {
  const errors = validateLoginForm(null);

  assert.equal(Object.keys(errors).length, 2);
});

test("does not mutate original form data", () => {
  const formData = {
    email: "  demo@example.com  ",
    password: " Demo@12345 ",
  };

  const original = JSON.stringify(formData);

  validateLoginForm(formData);

  assert.equal(
    JSON.stringify(formData),
    original
  );
});

// Error Detection Tests

test("detects validation errors", () => {
  assert.equal(
    hasValidationErrors({
      email: "Invalid email.",
    }),
    true
  );
});

test("returns false for empty error object", () => {
  assert.equal(
    hasValidationErrors({}),
    false
  );
});

test("ignores empty error messages", () => {
  assert.equal(
    hasValidationErrors({
      email: "",
      password: "",
    }),
    false
  );
});

test("handles missing error objects", () => {
  assert.equal(
    hasValidationErrors(),
    false
  );

  assert.equal(
    hasValidationErrors(null),
    false
  );
});


test("accepts login data with remember me enabled", () => {
  assert.deepEqual(
    validateLoginForm({
      email: "demo@example.com",
      password: "Demo@12345",
      rememberMe: true,
    }),
    {}
  );
});

test("accepts login data with remember me disabled", () => {
  assert.deepEqual(
    validateLoginForm({
      email: "demo@example.com",
      password: "Demo@12345",
      rememberMe: false,
    }),
    {}
  );
});

test("remember me does not bypass validation", () => {
  assert.deepEqual(
    validateLoginForm({
      email: "",
      password: "",
      rememberMe: true,
    }),
    {
      email: "Email address is required.",
      password: "Password is required.",
    }
  );
});

test("validation does not modify remember me preference", () => {
  const formData = {
    email: "demo@example.com",
    password: "Demo@12345",
    rememberMe: true,
  };

  const original = { ...formData };

  validateLoginForm(formData);

  assert.deepEqual(formData, original);
});
