
import {
  REGISTRATION_ROLES,
  normalizeRegistrationRole,
} from "./registrationRole.js";

import {
  CONSENT_FIELDS,
  isConsentField,
} from "./registrationConsent.js";

export const REGISTRATION_FIELDS = Object.freeze([
  "fullName",
  "email",
  "phone",
  "companyName",
  "password",
  "confirmPassword",
  ...CONSENT_FIELDS,
]);

export function createInitialRegistrationForm() {
  return {
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
    acknowledgePrivacy: false,
  };
}

export function isRegistrationField(name) {
  return REGISTRATION_FIELDS.includes(name);
}

export function updateRegistrationField(
  formData,
  name,
  value
) {
  if (!isRegistrationField(name)) {
    return formData;
  }

  const expectedType = isConsentField(name)
    ? "boolean"
    : "string";

  if (typeof value !== expectedType) {
    return formData;
  }

  return {
    ...formData,
    [name]: value,
  };
}

export function getActiveRegistrationFields(role) {
  const normalizedRole =
    normalizeRegistrationRole(role);

  return REGISTRATION_FIELDS.filter(
    (field) =>
      field !== "companyName" ||
      normalizedRole === REGISTRATION_ROLES.EMPLOYER
  );
}

export function getActiveRegistrationData(
  formData = {},
  role
) {
  const normalizedRole =
    normalizeRegistrationRole(role);

  const activeFields =
    getActiveRegistrationFields(normalizedRole);

  const activeData = {
    role: normalizedRole,
  };

  activeFields.forEach((field) => {
    if (isConsentField(field)) {
      activeData[field] =
        formData?.[field] === true;

      return;
    }

    activeData[field] =
      typeof formData?.[field] === "string"
        ? formData[field]
        : "";
  });

  return activeData;
}
