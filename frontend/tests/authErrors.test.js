
import test from "node:test";
import assert from "node:assert/strict";

import {
  getAuthErrorMessage,
} from "../src/utils/authErrors.js";

test("handles HTTP 400 errors", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 400 },
    }),
    "Invalid request. Please check your details."
  );
});

test("handles HTTP 401 errors", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 401 },
    }),
    "Invalid email or password."
  );
});

test("handles HTTP 403 errors", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 403 },
    }),
    "You are not authorized to perform this action."
  );
});

test("handles HTTP 429 errors", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 429 },
    }),
    "Too many attempts. Please try again later."
  );
});

test("handles HTTP 500 errors", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 500 },
    }),
    "Server is temporarily unavailable. Please try again later."
  );
});

test("handles HTTP 502 errors", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 502 },
    }),
    "Server is temporarily unavailable. Please try again later."
  );
});

test("handles HTTP 503 errors", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 503 },
    }),
    "Server is temporarily unavailable. Please try again later."
  );
});

test("handles HTTP 504 errors", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 504 },
    }),
    "Server is temporarily unavailable. Please try again later."
  );
});

test("handles network errors", () => {
  assert.equal(
    getAuthErrorMessage({
      code: "ERR_NETWORK",
    }),
    "Unable to connect to the server. Please check your internet connection."
  );
});

test("handles Axios timeout errors", () => {
  assert.equal(
    getAuthErrorMessage({
      code: "ECONNABORTED",
    }),
    "The request timed out. Please try again."
  );
});

test("handles ETIMEDOUT errors", () => {
  assert.equal(
    getAuthErrorMessage({
      code: "ETIMEDOUT",
    }),
    "The request timed out. Please try again."
  );
});

test("handles unknown HTTP status codes", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 418 },
    }),
    "Something went wrong. Please try again."
  );
});

test("handles missing error values", () => {
  for (const error of [null, undefined, {}]) {
    assert.equal(
      getAuthErrorMessage(error),
      "Something went wrong. Please try again."
    );
  }
});

test("does not expose raw server messages", () => {
  const error = {
    response: {
      status: 500,
      data: {
        message: "Internal database exception",
      },
    },
  };

  assert.equal(
    getAuthErrorMessage(error),
    "Server is temporarily unavailable. Please try again later."
  );
});

test("does not expose raw JavaScript exceptions", () => {
  assert.equal(
    getAuthErrorMessage(
      new Error("Sensitive internal exception")
    ),
    "Something went wrong. Please try again."
  );
});

test("does not mutate the original error", () => {
  const error = {
    response: {
      status: 401,
    },
  };

  const original = JSON.stringify(error);

  getAuthErrorMessage(error);

  assert.equal(
    JSON.stringify(error),
    original
  );
});


test("handles registration conflict", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 409 },
    }),
    "Unable to complete registration with these details. Please check your information or try signing in."
  );
});

test("handles registration validation failure", () => {
  assert.equal(
    getAuthErrorMessage({
      response: { status: 422 },
    }),
    "Some information is invalid. Please review your details."
  );
});

test("does not expose conflict response details", () => {
  const message = getAuthErrorMessage({
    response: {
      status: 409,
      data: {
        message: "Internal database exception",
      },
    },
  });

  assert.equal(
    message.includes("Internal database exception"),
    false
  );
});

test("does not expose raw validation errors", () => {
  const message = getAuthErrorMessage({
    response: {
      status: 422,
      data: {
        message: "Internal validation exception",
      },
    },
  });

  assert.equal(
    message.includes("Internal validation exception"),
    false
  );
});
