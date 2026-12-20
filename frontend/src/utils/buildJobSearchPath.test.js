
import test from "node:test";
import assert from "node:assert/strict";

import {
  buildJobSearchPath,
} from "./buildJobSearchPath.js";

test("generates URL for a single keyword", () => {
  assert.equal(
    buildJobSearchPath("Java"),
    "/jobs?keyword=Java"
  );
});

test("encodes multiple words", () => {
  assert.equal(
    buildJobSearchPath("Java Developer"),
    "/jobs?keyword=Java+Developer"
  );
});

test("trims surrounding whitespace", () => {
  assert.equal(
    buildJobSearchPath("  React Developer  "),
    "/jobs?keyword=React+Developer"
  );
});

test("handles empty input", () => {
  assert.equal(
    buildJobSearchPath(""),
    "/jobs"
  );
});

test("handles whitespace-only input", () => {
  assert.equal(
    buildJobSearchPath("   "),
    "/jobs"
  );
});

test("handles undefined input", () => {
  assert.equal(
    buildJobSearchPath(),
    "/jobs"
  );
});

test("handles null input", () => {
  assert.equal(
    buildJobSearchPath(null),
    "/jobs"
  );
});

test("handles numeric input", () => {
  assert.equal(
    buildJobSearchPath(123),
    "/jobs"
  );
});

test("handles object input", () => {
  assert.equal(
    buildJobSearchPath({ keyword: "Java" }),
    "/jobs"
  );
});

test("encodes plus characters", () => {
  assert.equal(
    buildJobSearchPath("C++"),
    "/jobs?keyword=C%2B%2B"
  );
});

test("encodes ampersands", () => {
  assert.equal(
    buildJobSearchPath("Research & Development"),
    "/jobs?keyword=Research+%26+Development"
  );
});

test("encodes hash characters", () => {
  assert.equal(
    buildJobSearchPath("C# Developer"),
    "/jobs?keyword=C%23+Developer"
  );
});

test("encodes question marks", () => {
  assert.equal(
    buildJobSearchPath("Developer?"),
    "/jobs?keyword=Developer%3F"
  );
});

test("preserves Unicode keywords", () => {
  const keyword = "सॉफ्टवेयर डेवलपर";

  const path = buildJobSearchPath(keyword);

  const url = new URL(
    path,
    "https://jobportal.invalid"
  );

  assert.equal(
    url.searchParams.get("keyword"),
    keyword
  );
});

test("prevents additional query parameters from keyword", () => {
  const path = buildJobSearchPath(
    "Java&type=Contract"
  );

  const url = new URL(
    path,
    "https://jobportal.invalid"
  );

  assert.equal(
    url.searchParams.get("keyword"),
    "Java&type=Contract"
  );

  assert.equal(
    url.searchParams.has("type"),
    false
  );
});

test("always returns an internal jobs path", () => {
  const path = buildJobSearchPath(
    "https://example.com"
  );

  const url = new URL(
    path,
    "https://jobportal.invalid"
  );

  assert.equal(
    url.origin,
    "https://jobportal.invalid"
  );

  assert.equal(url.pathname, "/jobs");
});
