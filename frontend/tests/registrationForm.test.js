
import test from "node:test";
import assert from "node:assert/strict";

import {
  REGISTRATION_FIELDS,
  createInitialRegistrationForm,
  isRegistrationField,
  updateRegistrationField,
  getActiveRegistrationFields,
  getActiveRegistrationData,
} from "../src/utils/registrationForm.js";

test("creates initial registration form", () => {
  assert.deepEqual(
    createInitialRegistrationForm(),
    {
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
      acknowledgePrivacy: false,
    }
  );
});

test("creates a fresh form object each time", () => {
  assert.notEqual(
    createInitialRegistrationForm(),
    createInitialRegistrationForm()
  );
});

test("registration fields are immutable", () => {
  assert.equal(
    Object.isFrozen(REGISTRATION_FIELDS),
    true
  );
});

test("recognizes all registration fields", () => {
  REGISTRATION_FIELDS.forEach((field) => {
    assert.equal(
      isRegistrationField(field),
      true
    );
  });
});

test("rejects unknown registration fields", () => {
  assert.equal(
    isRegistrationField("admin"),
    false
  );
});

test("rejects missing registration fields", () => {
  for (const field of [
    null,
    undefined,
    "",
  ]) {
    assert.equal(
      isRegistrationField(field),
      false
    );
  }
});

test("updates full name field", () => {
  const form =
    createInitialRegistrationForm();

  const updated = updateRegistrationField(
    form,
    "fullName",
    "Demo User"
  );

  assert.equal(
    updated.fullName,
    "Demo User"
  );
});

test("preserves other registration fields", () => {
  const form = {
    ...createInitialRegistrationForm(),
    fullName: "Demo User",
    email: "demo@example.com",
  };

  const updated = updateRegistrationField(
    form,
    "phone",
    "9876543210"
  );

  assert.equal(updated.fullName, "Demo User");

  assert.equal(
    updated.email,
    "demo@example.com"
  );
});

test("does not mutate original form state", () => {
  const form =
    createInitialRegistrationForm();

  updateRegistrationField(
    form,
    "fullName",
    "Demo User"
  );

  assert.equal(form.fullName, "");
});

test("returns new object for valid update", () => {
  const form =
    createInitialRegistrationForm();

  const updated = updateRegistrationField(
    form,
    "email",
    "demo@example.com"
  );

  assert.notEqual(updated, form);
});

test("ignores unknown field updates", () => {
  const form =
    createInitialRegistrationForm();

  const updated = updateRegistrationField(
    form,
    "role",
    "admin"
  );

  assert.equal(updated, form);
});

test("rejects non-string field values", () => {
  const form =
    createInitialRegistrationForm();

  const updated = updateRegistrationField(
    form,
    "phone",
    9876543210
  );

  assert.equal(updated, form);
});

test("preserves leading phone number zeros", () => {
  const updated = updateRegistrationField(
    createInitialRegistrationForm(),
    "phone",
    "0123456789"
  );

  assert.equal(
    updated.phone,
    "0123456789"
  );
});

test("preserves password whitespace", () => {
  const updated = updateRegistrationField(
    createInitialRegistrationForm(),
    "password",
    " DemoPassword "
  );

  assert.equal(
    updated.password,
    " DemoPassword "
  );
});

test("supports clearing a field", () => {
  const form = {
    ...createInitialRegistrationForm(),
    fullName: "Demo User",
  };

  const updated = updateRegistrationField(
    form,
    "fullName",
    ""
  );

  assert.equal(updated.fullName, "");
});

test("returns job seeker fields", () => {
  assert.deepEqual(
    getActiveRegistrationFields("jobseeker"),
    [
      "fullName",
      "email",
      "phone",
      "password",
      "confirmPassword",
      "acceptTerms",
      "acknowledgePrivacy",
    ]
  );
});

test("returns employer fields", () => {
  assert.deepEqual(
    getActiveRegistrationFields("employer"),
    [...REGISTRATION_FIELDS]
  );
});

test("normalizes role for active fields", () => {
  assert.deepEqual(
    getActiveRegistrationFields("EMPLOYER"),
    [...REGISTRATION_FIELDS]
  );
});

test("defaults invalid roles to job seeker fields", () => {
  assert.deepEqual(
    getActiveRegistrationFields("admin"),
    getActiveRegistrationFields("jobseeker")
  );
});

test("excludes company name from job seeker data", () => {
  const form = {
    ...createInitialRegistrationForm(),
    companyName: "TechNova",
  };

  const data = getActiveRegistrationData(
    form,
    "jobseeker"
  );

  assert.equal(data.role, "jobseeker");

  assert.equal(
    Object.hasOwn(data, "companyName"),
    false
  );
});

test("includes company name in employer data", () => {
  const form = {
    ...createInitialRegistrationForm(),
    companyName: "TechNova",
  };

  const data = getActiveRegistrationData(
    form,
    "employer"
  );

  assert.equal(data.role, "employer");

  assert.equal(
    data.companyName,
    "TechNova"
  );
});

test("preserves company name in original state", () => {
  const form = {
    ...createInitialRegistrationForm(),
    companyName: "TechNova",
  };

  getActiveRegistrationData(
    form,
    "jobseeker"
  );

  assert.equal(
    form.companyName,
    "TechNova"
  );
});

test("excludes unexpected form properties", () => {
  const form = {
    ...createInitialRegistrationForm(),
    isAdmin: true,
  };

  const data = getActiveRegistrationData(
    form,
    "employer"
  );

  assert.equal(
    Object.hasOwn(data, "isAdmin"),
    false
  );
});

test("handles missing form data", () => {
  const data = getActiveRegistrationData(
    undefined,
    "jobseeker"
  );

  assert.equal(data.fullName, "");
  assert.equal(data.email, "");
  assert.equal(data.password, "");
});

test("handles invalid field data types", () => {
  const data = getActiveRegistrationData(
    {
      fullName: null,
      phone: 9876543210,
    },
    "jobseeker"
  );

  assert.equal(data.fullName, "");
  assert.equal(data.phone, "");
});


test("updates terms acceptance", () => {
  const updated = updateRegistrationField(
    createInitialRegistrationForm(),
    "acceptTerms",
    true
  );

  assert.equal(updated.acceptTerms, true);
});

test("updates privacy acknowledgement", () => {
  const updated = updateRegistrationField(
    createInitialRegistrationForm(),
    "acknowledgePrivacy",
    true
  );

  assert.equal(updated.acknowledgePrivacy, true);
});

test("rejects string consent values", () => {
  const form = createInitialRegistrationForm();

  assert.equal(
    updateRegistrationField(
      form,
      "acceptTerms",
      "true"
    ),
    form
  );
});

test("rejects boolean values for text fields", () => {
  const form = createInitialRegistrationForm();

  assert.equal(
    updateRegistrationField(
      form,
      "email",
      true
    ),
    form
  );
});

test("preserves consent in active registration data", () => {
  const data = getActiveRegistrationData(
    {
      ...createInitialRegistrationForm(),
      acceptTerms: true,
      acknowledgePrivacy: true,
    },
    "jobseeker"
  );

  assert.equal(data.acceptTerms, true);
  assert.equal(data.acknowledgePrivacy, true);
});

test("defaults invalid consent values to false", () => {
  const data = getActiveRegistrationData(
    {
      acceptTerms: "true",
      acknowledgePrivacy: 1,
    },
    "employer"
  );

  assert.equal(data.acceptTerms, false);
  assert.equal(data.acknowledgePrivacy, false);
});
