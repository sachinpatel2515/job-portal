
import test from "node:test";
import assert from "node:assert/strict";

import { getPageTitle } from "./getPageTitle.js";

const testCases = [
  ["/", "Find Your Dream Job | JobPortal"],
  ["/jobs", "Find Jobs | JobPortal"],
  ["/companies", "Explore Companies | JobPortal"],
  ["/saved-jobs", "Saved Jobs | JobPortal"],
  ["/login", "Sign In | JobPortal"],
  ["/register", "Create Account | JobPortal"],
  ["/forgot-password", "Forgot Password | JobPortal"],
  ["/dashboard", "Dashboard | JobPortal"],
  ["/about", "About Us | JobPortal"],
  ["/jobs/1", "Job Details | JobPortal"],
  ["/jobs/99999", "Job Details | JobPortal"],
  ["/companies/technova", "Company Profile | JobPortal"],
  ["/unknown", "Page Not Found | JobPortal"],
  ["/abc/xyz", "Page Not Found | JobPortal"],
  ["/jobs/", "Find Jobs | JobPortal"],
  ["/ABOUT", "About Us | JobPortal"],
  ["/jobs/1/extra", "Page Not Found | JobPortal"],
  [null, "Page Not Found | JobPortal"],
  [123, "Page Not Found | JobPortal"],
  [undefined, "Find Your Dream Job | JobPortal"],
  ["constructor", "Page Not Found | JobPortal"],
  ["/companies/technova/", "Company Profile | JobPortal"],
];

for (const [pathname, expected] of testCases) {
  test(`returns correct title for ${String(pathname)}`, () => {
    assert.equal(
      getPageTitle(pathname),
      expected
    );
  });
}
