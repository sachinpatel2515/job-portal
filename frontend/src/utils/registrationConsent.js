
export const CONSENT_FIELDS = Object.freeze([
  "acceptTerms",
  "acknowledgePrivacy",
]);

export function isConsentField(name) {
  return CONSENT_FIELDS.includes(name);
}

export function validateTermsAcceptance(value) {
  return value === true
    ? ""
    : "You must accept the Terms and Conditions.";
}

export function validatePrivacyAcknowledgement(value) {
  return value === true
    ? ""
    : "Please acknowledge the Privacy Policy.";
}

export function validateRegistrationConsent(
  formData = {}
) {
  const errors = {};

  const termsError = validateTermsAcceptance(
    formData?.acceptTerms
  );

  const privacyError =
    validatePrivacyAcknowledgement(
      formData?.acknowledgePrivacy
    );

  if (termsError) {
    errors.acceptTerms = termsError;
  }

  if (privacyError) {
    errors.acknowledgePrivacy = privacyError;
  }

  return errors;
}
