
import test from "node:test";
import assert from "node:assert/strict";

import {
  buildRegistrationPayload,
} from "../src/utils/registrationPayload.js";

import {
  registrationPolicies,
} from "../src/data/registrationPolicies.js";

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

test("builds job seeker payload", () => {
  const payload = buildRegistrationPayload(
    validForm, "jobseeker"
  );

  assert.equal(payload.role, "jobseeker");
  assert.equal(payload.fullName, "Demo User");
});

test("builds employer payload", () => {
  const payload = buildRegistrationPayload(
    validForm, "employer"
  );

  assert.equal(payload.role, "employer");
  assert.equal(payload.companyName, "TechNova");
});

test("excludes company name for job seekers", () => {
  const payload = buildRegistrationPayload(
    validForm, "jobseeker"
  );

  assert.equal(
    Object.hasOwn(payload, "companyName"),
    false
  );
});

test("excludes password confirmation", () => {
  const payload = buildRegistrationPayload(
    validForm, "jobseeker"
  );

  assert.equal(
    Object.hasOwn(payload, "confirmPassword"),
    false
  );
});

test("trims full name", () => {
  const payload = buildRegistrationPayload(
    { ...validForm, fullName: " Demo User " },
    "jobseeker"
  );

  assert.equal(payload.fullName, "Demo User");
});

test("trims email", () => {
  const payload = buildRegistrationPayload(
    { ...validForm, email: " demo@example.com " },
    "jobseeker"
  );

  assert.equal(payload.email, "demo@example.com");
});

test("trims company name", () => {
  const payload = buildRegistrationPayload(
    { ...validForm, companyName: " TechNova " },
    "employer"
  );

  assert.equal(payload.companyName, "TechNova");
});

test("preserves password whitespace", () => {
  const password = " DemoPassword@12345 ";

  const payload = buildRegistrationPayload(
    {
      ...validForm,
      password,
      confirmPassword: password,
    },
    "jobseeker"
  );

  assert.equal(payload.password, password);
});

test("preserves phone as string", () => {
  const payload = buildRegistrationPayload(
    validForm, "jobseeker"
  );

  assert.equal(typeof payload.phone, "string");
  assert.equal(payload.phone, "9876543210");
});

test("includes terms acceptance", () => {
  const payload = buildRegistrationPayload(
    validForm, "jobseeker"
  );

  assert.equal(payload.acceptTerms, true);
});

test("includes privacy acknowledgement", () => {
  const payload = buildRegistrationPayload(
    validForm, "jobseeker"
  );

  assert.equal(payload.acknowledgePrivacy, true);
});

test("includes terms version", () => {
  const payload = buildRegistrationPayload(
    validForm, "jobseeker"
  );

  assert.equal(
    payload.termsVersion,
    registrationPolicies.terms.version
  );
});

test("includes privacy version", () => {
  const payload = buildRegistrationPayload(
    validForm, "jobseeker"
  );

  assert.equal(
    payload.privacyVersion,
    registrationPolicies.privacy.version
  );
});

test("excludes unauthorized properties", () => {
  const payload = buildRegistrationPayload(
    {
      ...validForm,
      isAdmin: true,
      permissions: ["ADMIN"],
      id: 100,
      isLoading: true,
    },
    "jobseeker"
  );

  assert.equal(Object.hasOwn(payload, "isAdmin"), false);
  assert.equal(Object.hasOwn(payload, "permissions"), false);
  assert.equal(Object.hasOwn(payload, "id"), false);
  assert.equal(Object.hasOwn(payload, "isLoading"), false);
});

test("rejects admin role", () => {
  assert.throws(() =>
    buildRegistrationPayload(validForm, "admin")
  );
});

test("rejects missing role", () => {
  assert.throws(() =>
    buildRegistrationPayload(validForm)
  );
});

test("rejects invalid form", () => {
  assert.throws(() =>
    buildRegistrationPayload({}, "jobseeker")
  );
});

test("rejects missing company name", () => {
  assert.throws(() =>
    buildRegistrationPayload(
      { ...validForm, companyName: "" },
      "employer"
    )
  );
});

test("rejects unaccepted terms", () => {
  assert.throws(() =>
    buildRegistrationPayload(
      { ...validForm, acceptTerms: false },
      "jobseeker"
    )
  );
});

test("rejects missing privacy acknowledgement", () => {
  assert.throws(() =>
    buildRegistrationPayload(
      { ...validForm, acknowledgePrivacy: false },
      "jobseeker"
    )
  );
});

test("rejects mismatched passwords", () => {
  assert.throws(() =>
    buildRegistrationPayload(
      {
        ...validForm,
        confirmPassword: "DifferentPassword",
      },
      "jobseeker"
    )
  );
});

test("rejects weak password", () => {
  assert.throws(() =>
    buildRegistrationPayload(
      {
        ...validForm,
        password: "abc",
        confirmPassword: "abc",
      },
      "jobseeker"
    )
  );
});

test("rejects invalid phone number", () => {
  assert.throws(() =>
    buildRegistrationPayload(
      { ...validForm, phone: "1234567890" },
      "jobseeker"
    )
  );
});

test("does not mutate original form", () => {
  const form = { ...validForm };
  const original = { ...form };

  buildRegistrationPayload(form, "employer");

  assert.deepEqual(form, original);
});
