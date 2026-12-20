
export const PASSWORD_POLICY = Object.freeze({
  MIN_LENGTH: 15,
  MAX_LENGTH: 128,
});

export function getPasswordRequirements(password) {
  const value =
    typeof password === "string"
      ? password
      : "";

  const length = Array.from(value).length;

  return {
    minLength:
      length >= PASSWORD_POLICY.MIN_LENGTH,

    maxLength:
      length > 0 &&
      length <= PASSWORD_POLICY.MAX_LENGTH,

    notBlank:
      value.trim().length > 0,

    uppercase: /[A-Z]/.test(value),

    lowercase: /[a-z]/.test(value),

    number: /[0-9]/.test(value),

    specialCharacter:
      /[^\p{L}\p{N}\s]/u.test(value),
  };
}

export function isPasswordValid(password) {
  const requirements =
    getPasswordRequirements(password);

  return (
    requirements.minLength &&
    requirements.maxLength &&
    requirements.notBlank
  );
}

export function getPasswordStrength(password) {
  if (
    typeof password !== "string" ||
    password.length === 0
  ) {
    return {
      score: 0,
      label: "Not entered",
      level: "empty",
    };
  }

  if (!isPasswordValid(password)) {
    return {
      score: 1,
      label: "Weak",
      level: "weak",
    };
  }

  const requirements =
    getPasswordRequirements(password);

  const diversity = [
    requirements.uppercase,
    requirements.lowercase,
    requirements.number,
    requirements.specialCharacter,
  ].filter(Boolean).length;

  const length = Array.from(password).length;

  const score = Math.min(
    4,
    2 +
      Number(length >= 20) +
      Number(diversity >= 3)
  );

  const levels = {
    2: {
      label: "Fair",
      level: "fair",
    },
    3: {
      label: "Good",
      level: "good",
    },
    4: {
      label: "Strong",
      level: "strong",
    },
  };

  return {
    score,
    ...levels[score],
  };
}

export function doPasswordsMatch(
  password,
  confirmPassword
) {
  return (
    typeof password === "string" &&
    typeof confirmPassword === "string" &&
    password.length > 0 &&
    password === confirmPassword
  );
}
