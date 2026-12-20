
import test from "node:test";
import assert from "node:assert/strict";

import {
  buildLoginPayload,
  buildForgotPasswordPayload,
  createAuthService,
} from "../src/services/authService.js";

const credentials = {
  email: "demo@example.com",
  password: "Demo@12345",
  rememberMe: true,
};

test("builds a valid login payload", () => {
  assert.deepEqual(
    buildLoginPayload(credentials),
    credentials
  );
});

test("trims surrounding email whitespace", () => {
  const payload = buildLoginPayload({
    ...credentials,
    email: "  demo@example.com  ",
  });

  assert.equal(
    payload.email,
    "demo@example.com"
  );
});

test("preserves password whitespace", () => {
  const payload = buildLoginPayload({
    ...credentials,
    password: " Demo@12345 ",
  });

  assert.equal(
    payload.password,
    " Demo@12345 "
  );
});

test("defaults remember me to false", () => {
  assert.equal(
    buildLoginPayload({}).rememberMe,
    false
  );
});

test("requires a Boolean remember me preference", () => {
  assert.equal(
    buildLoginPayload({
      rememberMe: "true",
    }).rememberMe,
    false
  );
});

test("excludes unexpected payload properties", () => {
  const payload = buildLoginPayload({
    ...credentials,
    role: "ADMIN",
  });

  assert.equal("role" in payload, false);
});

test("does not mutate original login data", () => {
  const data = {
    ...credentials,
    email: " demo@example.com ",
  };

  const original = { ...data };

  buildLoginPayload(data);

  assert.deepEqual(data, original);
});

test("builds password recovery payload", () => {
  assert.deepEqual(
    buildForgotPasswordPayload(
      " demo@example.com "
    ),
    {
      email: "demo@example.com",
    }
  );
});

test("handles missing recovery email", () => {
  assert.deepEqual(
    buildForgotPasswordPayload(),
    { email: "" }
  );
});

test("development login does not authenticate", async () => {
  const service = createAuthService({
    enabled: false,
  });

  const result =
    await service.login(credentials);

  assert.equal(result.mode, "development");

  assert.equal(
    result.authenticated,
    false
  );
});

test("development login makes no API request", async () => {
  const service = createAuthService({
    enabled: false,

    client: {
      post() {
        assert.fail(
          "API should not be called"
        );
      },
    },
  });

  await service.login(credentials);
});

test("development recovery makes no API request", async () => {
  const service = createAuthService({
    enabled: false,

    client: {
      post() {
        assert.fail(
          "API should not be called"
        );
      },
    },
  });

  const result =
    await service.forgotPassword(
      "demo@example.com"
    );

  assert.equal(
    result.mode,
    "development"
  );
});

test("API login sends correct endpoint and payload", async () => {
  const service = createAuthService({
    enabled: true,

    client: {
      async post(url, payload) {
        assert.equal(
          url,
          "/auth/login"
        );

        assert.deepEqual(
          payload,
          credentials
        );

        return {
          data: {
            user: { id: 1 },
          },
        };
      },
    },
  });

  const result =
    await service.login(credentials);

  assert.equal(result.mode, "api");

  assert.deepEqual(
    result.data,
    { user: { id: 1 } }
  );
});

test("API recovery sends correct endpoint and payload", async () => {
  const service = createAuthService({
    enabled: true,

    client: {
      async post(url, payload) {
        assert.equal(
          url,
          "/auth/forgot-password"
        );

        assert.deepEqual(
          payload,
          { email: "demo@example.com" }
        );

        return { data: {} };
      },
    },
  });

  const result =
    await service.forgotPassword(
      "demo@example.com"
    );

  assert.equal(result.mode, "api");

  assert.match(
    result.message,
    /If an account exists/
  );
});

test("login request errors propagate to submission hook", async () => {
  const service = createAuthService({
    enabled: true,

    client: {
      async post() {
        throw new Error("Request failed");
      },
    },
  });

  await assert.rejects(
    () => service.login(credentials),
    /Request failed/
  );
});

test("recovery request errors propagate to submission hook", async () => {
  const service = createAuthService({
    enabled: true,

    client: {
      async post() {
        throw new Error("Request failed");
      },
    },
  });

  await assert.rejects(
    () =>
      service.forgotPassword(
        "demo@example.com"
      ),
    /Request failed/
  );
});
