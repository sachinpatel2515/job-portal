
import {
  REGISTRATION_ROLES,
  isValidRegistrationRole,
} from "./registrationRole.js";

import {
  validateRegistrationForm,
} from "./registrationValidation.js";

import {
  hasValidationErrors,
} from "./authValidation.js";

import {
  registrationPolicies,
} from "../data/registrationPolicies.js";

export function buildRegistrationPayload(
  formData = {},
  role
) {
  if (!isValidRegistrationRole(role)) {
    throw new Error("Invalid registration role.");
  }

  const errors = validateRegistrationForm(
    formData,
    role
  );

  if (hasValidationErrors(errors)) {
    throw new Error("Invalid registration details.");
  }

  const payload = {
    fullName: formData.fullName.trim(),
    email: formData.email.trim(),
    phone: formData.phone,
    role,
    password: formData.password,

    acceptTerms:
      formData.acceptTerms === true,

    acknowledgePrivacy:
      formData.acknowledgePrivacy === true,

    termsVersion:
      registrationPolicies.terms.version,

    privacyVersion:
      registrationPolicies.privacy.version,
  };

  if (
    role === REGISTRATION_ROLES.EMPLOYER
  ) {
    payload.companyName =
      formData.companyName.trim();
  }

  return payload;
}
