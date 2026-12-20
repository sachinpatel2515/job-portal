
const EMAIL_PATTERN =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Email Validation
export function validateEmail(email) {
  if (
    typeof email !== "string" ||
    !email.trim()
  ) {
    return "Email address is required.";
  }

  const normalizedEmail = email.trim();

  if (normalizedEmail.length > 254) {
    return "Email address is too long.";
  }

  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    return "Please enter a valid email address.";
  }

  return "";
}

// Login Password Validation
export function validateLoginPassword(password) {
  if (
    typeof password !== "string" ||
    password.length === 0
  ) {
    return "Password is required.";
  }

  return "";
}

// Individual Field Validation
export function validateLoginField(name, value) {
  switch (name) {
    case "email":
      return validateEmail(value);

    case "password":
      return validateLoginPassword(value);

    default:
      return "";
  }
}

// Complete Login Form Validation
export function validateLoginForm(formData = {}) {
  const errors = {};

  const emailError = validateEmail(
    formData?.email
  );

  const passwordError = validateLoginPassword(
    formData?.password
  );

  if (emailError) {
    errors.email = emailError;
  }

  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}

// Check Whether Errors Exist
export function hasValidationErrors(errors = {}) {
  return Object.values(errors ?? {}).some(Boolean);
}
