
import test from "node:test";
import assert from "node:assert/strict";

import {
  validateFullName,
  validatePhone,
  validateCompanyName,
  validateRegistrationPassword,
  validateConfirmPassword,
  validateRegistrationField,
  validateRegistrationForm,
} from "../src/utils/registrationValidation.js";

const validForm = {
  fullName: "Demo User",
  email: "demo@example.com",
  phone: "9876543210",
  companyName: "TechNova",
  password: "DemoPassword@12345",
  confirmPassword: "DemoPassword@12345",
  acceptTerms: true,
  acknowledgePrivacy: true,
};

// Full Name Tests

test("accepts valid full name", () => {
  assert.equal(validateFullName("Demo User"), "");
});

test("accepts surrounding name whitespace", () => {
  assert.equal(validateFullName(" Demo User "), "");
});

test("accepts Unicode names", () => {
  assert.equal(validateFullName("सचिन वर्मा"), "");
});

test("accepts hyphenated names", () => {
  assert.equal(validateFullName("Anne-Marie"), "");
});

test("accepts apostrophes in names", () => {
  assert.equal(validateFullName("John O'Neil"), "");
});

test("rejects empty full name", () => {
  assert.notEqual(validateFullName(""), "");
});

test("rejects whitespace-only name", () => {
  assert.notEqual(validateFullName("   "), "");
});

test("rejects single-character name", () => {
  assert.notEqual(validateFullName("A"), "");
});

test("rejects excessively long name", () => {
  assert.notEqual(
    validateFullName("A".repeat(101)),
    ""
  );
});

test("rejects numbers in name", () => {
  assert.notEqual(validateFullName("Demo123"), "");
});

test("rejects invalid name symbols", () => {
  assert.notEqual(validateFullName("Demo@User"), "");
});

test("rejects name without letters", () => {
  assert.notEqual(validateFullName("..."), "");
});

// Phone Tests

test("accepts valid mobile number format", () => {
  assert.equal(validatePhone("9876543210"), "");
});

test("accepts supported starting digits", () => {
  for (const digit of ["6", "7", "8", "9"]) {
    assert.equal(
      validatePhone(`${digit}123456789`),
      ""
    );
  }
});

test("rejects empty phone number", () => {
  assert.notEqual(validatePhone(""), "");
});

test("rejects short phone number", () => {
  assert.notEqual(validatePhone("98765"), "");
});

test("rejects long phone number", () => {
  assert.notEqual(
    validatePhone("98765432101"),
    ""
  );
});

test("rejects invalid starting digit", () => {
  assert.notEqual(
    validatePhone("1234567890"),
    ""
  );
});

test("rejects alphabetic phone number", () => {
  assert.notEqual(
    validatePhone("abcdefghij"),
    ""
  );
});

test("rejects numeric data type for phone", () => {
  assert.notEqual(
    validatePhone(9876543210),
    ""
  );
});

test("rejects phone number with symbols", () => {
  assert.notEqual(
    validatePhone("98765-43210"),
    ""
  );
});

// Company Tests

test("accepts valid company name", () => {
  assert.equal(validateCompanyName("TechNova"), "");
});

test("accepts company name with symbols", () => {
  assert.equal(
    validateCompanyName("ABC & Co. Pvt. Ltd."),
    ""
  );
});

test("rejects empty company name", () => {
  assert.notEqual(validateCompanyName(""), "");
});

test("rejects whitespace-only company name", () => {
  assert.notEqual(validateCompanyName("   "), "");
});

test("rejects short company name", () => {
  assert.notEqual(validateCompanyName("A"), "");
});

test("rejects excessively long company name", () => {
  assert.notEqual(
    validateCompanyName("A".repeat(151)),
    ""
  );
});

// Password Tests

test("accepts nonempty password", () => {
  assert.equal(
    validateRegistrationPassword("DemoPassword@12345"),
    ""
  );
});

test("rejects empty password", () => {
  assert.notEqual(
    validateRegistrationPassword(""),
    ""
  );
});

test("accepts matching passwords", () => {
  assert.equal(
    validateConfirmPassword("Demo@12345", "Demo@12345"),
    ""
  );
});

test("rejects mismatched passwords", () => {
  assert.notEqual(
    validateConfirmPassword("Password1", "Password2"),
    ""
  );
});

test("rejects empty confirmation", () => {
  assert.notEqual(
    validateConfirmPassword("", "Password1"),
    ""
  );
});

// Field-Level Tests

test("validates email using existing validator", () => {
  assert.notEqual(
    validateRegistrationField(
      "email",
      "invalid-email"
    ),
    ""
  );
});

test("ignores company field for job seekers", () => {
  assert.equal(
    validateRegistrationField(
      "companyName",
      "",
      {},
      "jobseeker"
    ),
    ""
  );
});

test("requires company field for employers", () => {
  assert.notEqual(
    validateRegistrationField(
      "companyName",
      "",
      {},
      "employer"
    ),
    ""
  );
});

test("ignores unknown field names", () => {
  assert.equal(
    validateRegistrationField("unknown", ""),
    ""
  );
});

// Complete Form Tests

test("accepts valid job seeker form", () => {
  assert.deepEqual(
    validateRegistrationForm(validForm, "jobseeker"),
    {}
  );
});

test("accepts valid employer form", () => {
  assert.deepEqual(
    validateRegistrationForm(validForm, "employer"),
    {}
  );
});

test("job seeker does not require company name", () => {
  assert.deepEqual(
    validateRegistrationForm(
      { ...validForm, companyName: "" },
      "jobseeker"
    ),
    {}
  );
});

test("employer requires company name", () => {
  const errors = validateRegistrationForm(
    { ...validForm, companyName: "" },
    "employer"
  );

  assert.equal(
    errors.companyName,
    "Company name is required."
  );
});

test("validates all empty job seeker fields", () => {
  const errors = validateRegistrationForm(
    {},
    "jobseeker"
  );

  assert.equal(Object.keys(errors).length, 7);
});

test("validates all empty employer fields", () => {
  const errors = validateRegistrationForm(
    {},
    "employer"
  );

  assert.equal(Object.keys(errors).length, 8);
});

test("detects password mismatch in complete form", () => {
  const errors = validateRegistrationForm(
    {
      ...validForm,
      confirmPassword: "DifferentPassword",
    },
    "jobseeker"
  );

  assert.equal(
    errors.confirmPassword,
    "Passwords do not match."
  );
});

test("does not mutate original form data", () => {
  const form = { ...validForm };
  const original = { ...form };

  validateRegistrationForm(form, "employer");

  assert.deepEqual(form, original);
});

test("handles null form data", () => {
  const errors = validateRegistrationForm(
    null,
    "jobseeker"
  );

  assert.equal(Object.keys(errors).length, 7);
});

test("normalizes employer role", () => {
  const errors = validateRegistrationForm(
    { ...validForm, companyName: "" },
    "EMPLOYER"
  );

  assert.notEqual(errors.companyName, undefined);
});


test("rejects short registration password", () => {
  assert.notEqual(
    validateRegistrationPassword("Demo123"),
    ""
  );
});

test("rejects excessively long registration password", () => {
  assert.notEqual(
    validateRegistrationPassword("a".repeat(129)),
    ""
  );
});

test("rejects whitespace-only registration password", () => {
  assert.notEqual(
    validateRegistrationPassword(" ".repeat(20)),
    ""
  );
});

test("accepts long registration passphrase", () => {
  assert.equal(
    validateRegistrationPassword("river garden mountain"),
    ""
  );
});

test("detects weak password in complete registration form", () => {
  const errors = validateRegistrationForm(
    {
      ...validForm,
      password: "abc",
      confirmPassword: "abc",
    },
    "jobseeker"
  );

  assert.notEqual(errors.password, undefined);
});

test("accepts maximum registration password length", () => {
  assert.equal(
    validateRegistrationPassword("a".repeat(128)),
    ""
  );
});


test("requires terms acceptance for job seekers", () => {
  const errors = validateRegistrationForm(
    {
      ...validForm,
      acceptTerms: false,
    },
    "jobseeker"
  );

  assert.ok(errors.acceptTerms);
});

test("requires privacy acknowledgement for employers", () => {
  const errors = validateRegistrationForm(
    {
      ...validForm,
      acknowledgePrivacy: false,
    },
    "employer"
  );

  assert.ok(errors.acknowledgePrivacy);
});

test("rejects non-boolean consent values", () => {
  const errors = validateRegistrationForm(
    {
      ...validForm,
      acceptTerms: "true",
      acknowledgePrivacy: 1,
    },
    "jobseeker"
  );

  assert.ok(errors.acceptTerms);
  assert.ok(errors.acknowledgePrivacy);
});

test("accepts complete employer registration with consent", () => {
  assert.deepEqual(
    validateRegistrationForm(
      validForm,
      "employer"
    ),
    {}
  );
});
