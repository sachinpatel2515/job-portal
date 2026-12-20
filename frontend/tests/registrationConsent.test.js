
import test from "node:test";
import assert from "node:assert/strict";

import {
  CONSENT_FIELDS,
  isConsentField,
  validateTermsAcceptance,
  validatePrivacyAcknowledgement,
  validateRegistrationConsent,
} from "../src/utils/registrationConsent.js";

test("defines required consent fields", () => {
  assert.deepEqual(CONSENT_FIELDS, [
    "acceptTerms",
    "acknowledgePrivacy",
  ]);
});

test("consent fields are immutable", () => {
  assert.equal(
    Object.isFrozen(CONSENT_FIELDS),
    true
  );
});

test("recognizes terms acceptance field", () => {
  assert.equal(
    isConsentField("acceptTerms"),
    true
  );
});

test("recognizes privacy acknowledgement field", () => {
  assert.equal(
    isConsentField("acknowledgePrivacy"),
    true
  );
});

test("rejects unrelated consent fields", () => {
  assert.equal(
    isConsentField("email"),
    false
  );
});

test("accepts terms when explicitly selected", () => {
  assert.equal(
    validateTermsAcceptance(true),
    ""
  );
});

test("rejects unaccepted terms", () => {
  assert.notEqual(
    validateTermsAcceptance(false),
    ""
  );
});

test("rejects string terms acceptance", () => {
  assert.notEqual(
    validateTermsAcceptance("true"),
    ""
  );
});

test("rejects numeric terms acceptance", () => {
  assert.notEqual(
    validateTermsAcceptance(1),
    ""
  );
});

test("rejects missing terms acceptance", () => {
  assert.notEqual(
    validateTermsAcceptance(undefined),
    ""
  );
});

test("accepts privacy acknowledgement", () => {
  assert.equal(
    validatePrivacyAcknowledgement(true),
    ""
  );
});

test("rejects missing privacy acknowledgement", () => {
  assert.notEqual(
    validatePrivacyAcknowledgement(false),
    ""
  );
});

test("rejects string privacy acknowledgement", () => {
  assert.notEqual(
    validatePrivacyAcknowledgement("true"),
    ""
  );
});

test("accepts complete registration consent", () => {
  assert.deepEqual(
    validateRegistrationConsent({
      acceptTerms: true,
      acknowledgePrivacy: true,
    }),
    {}
  );
});

test("detects missing terms acceptance", () => {
  const errors = validateRegistrationConsent({
    acceptTerms: false,
    acknowledgePrivacy: true,
  });

  assert.ok(errors.acceptTerms);
  assert.equal(errors.acknowledgePrivacy, undefined);
});

test("detects missing privacy acknowledgement", () => {
  const errors = validateRegistrationConsent({
    acceptTerms: true,
    acknowledgePrivacy: false,
  });

  assert.ok(errors.acknowledgePrivacy);
  assert.equal(errors.acceptTerms, undefined);
});

test("detects both missing consent fields", () => {
  const errors =
    validateRegistrationConsent({});

  assert.equal(Object.keys(errors).length, 2);
});

test("handles null consent data", () => {
  const errors =
    validateRegistrationConsent(null);

  assert.equal(Object.keys(errors).length, 2);
});

test("does not mutate consent data", () => {
  const data = {
    acceptTerms: false,
    acknowledgePrivacy: true,
  };

  const original = { ...data };

  validateRegistrationConsent(data);

  assert.deepEqual(data, original);
});
