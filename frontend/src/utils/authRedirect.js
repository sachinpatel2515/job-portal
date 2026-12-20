
const INTERNAL_ORIGIN =
  "https://jobportal.invalid";

const ALLOWED_PATHS = [
  /^\/$/,
  /^\/dashboard$/,
  /^\/jobs$/,
  /^\/jobs\/[1-9]\d*$/,
  /^\/companies$/,
  /^\/companies\/[a-z0-9-]+$/,
  /^\/saved-jobs$/,
];

// Detect ASCII control characters
function hasControlCharacters(value) {
  return Array.from(value).some((character) => {
    const code = character.charCodeAt(0);

    return code <= 31 || code === 127;
  });
}

// Validate internal redirect
function isSafeRedirect(value) {
  if (typeof value !== "string") {
    return false;
  }

  if (
    !value.startsWith("/") ||
    value.startsWith("//") ||
    /[\\\s]/.test(value) ||
    hasControlCharacters(value)
  ) {
    return false;
  }

  try {
    const url = new URL(
      value,
      INTERNAL_ORIGIN
    );

    if (url.origin !== INTERNAL_ORIGIN) {
      return false;
    }

    const rawPath =
      value.split(/[?#]/)[0];

    if (rawPath !== url.pathname) {
      return false;
    }

    return ALLOWED_PATHS.some(
      (pattern) => pattern.test(url.pathname)
    );

  } catch {
    return false;
  }
}

// Return safe redirect destination
export function getSafeRedirect(
  redirect,
  fallback = "/dashboard"
) {
  if (isSafeRedirect(redirect)) {
    return redirect;
  }

  return isSafeRedirect(fallback)
    ? fallback
    : "/dashboard";
}
