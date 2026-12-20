
import test from "node:test";
import assert from "node:assert/strict";

import {
  getSafeRedirect,
} from "../src/utils/authRedirect.js";

test("allows homepage redirect", () => {
  assert.equal(
    getSafeRedirect("/"),
    "/"
  );
});

test("allows dashboard redirect", () => {
  assert.equal(
    getSafeRedirect("/dashboard"),
    "/dashboard"
  );
});

test("allows jobs listing redirect", () => {
  assert.equal(
    getSafeRedirect("/jobs"),
    "/jobs"
  );
});

test("allows job details redirect", () => {
  assert.equal(
    getSafeRedirect("/jobs/1"),
    "/jobs/1"
  );
});

test("allows companies listing redirect", () => {
  assert.equal(
    getSafeRedirect("/companies"),
    "/companies"
  );
});

test("allows company profile redirect", () => {
  assert.equal(
    getSafeRedirect("/companies/technova"),
    "/companies/technova"
  );
});

test("allows saved jobs redirect", () => {
  assert.equal(
    getSafeRedirect("/saved-jobs"),
    "/saved-jobs"
  );
});

test("preserves query parameters", () => {
  assert.equal(
    getSafeRedirect("/jobs?keyword=Java"),
    "/jobs?keyword=Java"
  );
});

test("preserves hash fragments", () => {
  assert.equal(
    getSafeRedirect("/jobs#results"),
    "/jobs#results"
  );
});

test("rejects external HTTPS URLs", () => {
  assert.equal(
    getSafeRedirect("https://example.com"),
    "/dashboard"
  );
});

test("rejects protocol-relative URLs", () => {
  assert.equal(
    getSafeRedirect("//example.com"),
    "/dashboard"
  );
});

test("rejects javascript URLs", () => {
  assert.equal(
    getSafeRedirect("javascript:alert(1)"),
    "/dashboard"
  );
});

test("rejects backslash redirects", () => {
  assert.equal(
    getSafeRedirect("/\\example.com"),
    "/dashboard"
  );
});

test("rejects encoded external paths", () => {
  assert.equal(
    getSafeRedirect("/%2f%2fexample.com"),
    "/dashboard"
  );
});

test("rejects path traversal", () => {
  assert.equal(
    getSafeRedirect("/jobs/../dashboard"),
    "/dashboard"
  );
});

test("rejects authentication redirect loops", () => {
  for (const path of [
    "/login",
    "/register",
    "/forgot-password",
  ]) {
    assert.equal(
      getSafeRedirect(path),
      "/dashboard"
    );
  }
});

test("rejects unknown routes", () => {
  assert.equal(
    getSafeRedirect("/unknown"),
    "/dashboard"
  );
});

test("handles missing redirect values", () => {
  for (const value of [
    null,
    undefined,
    "",
    123,
  ]) {
    assert.equal(
      getSafeRedirect(value),
      "/dashboard"
    );
  }
});

test("supports a safe custom fallback", () => {
  assert.equal(
    getSafeRedirect(null, "/jobs"),
    "/jobs"
  );
});

test("rejects an unsafe custom fallback", () => {
  assert.equal(
    getSafeRedirect(
      null,
      "https://example.com"
    ),
    "/dashboard"
  );
});


test("rejects null control characters", () => {
  assert.equal(
    getSafeRedirect("/jobs\u0000"),
    "/dashboard"
  );
});

test("rejects newline characters", () => {
  assert.equal(
    getSafeRedirect("/jobs\n"),
    "/dashboard"
  );
});

test("rejects tab characters", () => {
  assert.equal(
    getSafeRedirect("/jobs\t"),
    "/dashboard"
  );
});

test("rejects delete control characters", () => {
  assert.equal(
    getSafeRedirect("/jobs\u007f"),
    "/dashboard"
  );
});

test("rejects control characters in query parameters", () => {
  assert.equal(
    getSafeRedirect("/jobs?keyword=Java\u0001"),
    "/dashboard"
  );
});
