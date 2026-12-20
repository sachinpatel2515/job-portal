
export const REGISTRATION_ROLES = Object.freeze({
  JOB_SEEKER: "jobseeker",
  EMPLOYER: "employer",
});

export function isValidRegistrationRole(role) {
  return Object.values(
    REGISTRATION_ROLES
  ).includes(role);
}

export function normalizeRegistrationRole(role) {
  if (typeof role !== "string") {
    return REGISTRATION_ROLES.JOB_SEEKER;
  }

  const normalizedRole =
    role.trim().toLowerCase();

  return isValidRegistrationRole(normalizedRole)
    ? normalizedRole
    : REGISTRATION_ROLES.JOB_SEEKER;
}
