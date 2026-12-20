
const SITE_NAME = "JobPortal";

const pageTitles = Object.freeze({
  "/": "Find Your Dream Job",
  "/jobs": "Find Jobs",
  "/companies": "Explore Companies",
  "/saved-jobs": "Saved Jobs",
  "/login": "Sign In",
  "/register": "Create Account",
  "/forgot-password": "Forgot Password",
  "/dashboard": "Dashboard",
  "/about": "About Us",
});

export function getPageTitle(pathname = "/") {
  if (typeof pathname !== "string") {
    return `Page Not Found | ${SITE_NAME}`;
  }

  const normalizedPath =
    pathname.replace(/\/+$/, "").toLowerCase() || "/";

  if (Object.hasOwn(pageTitles, normalizedPath)) {
    return `${pageTitles[normalizedPath]} | ${SITE_NAME}`;
  }

  if (/^\/jobs\/[^/]+$/.test(normalizedPath)) {
    return `Job Details | ${SITE_NAME}`;
  }

  if (/^\/companies\/[^/]+$/.test(normalizedPath)) {
    return `Company Profile | ${SITE_NAME}`;
  }

  return `Page Not Found | ${SITE_NAME}`;
}
