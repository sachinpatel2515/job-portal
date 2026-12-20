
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


const validRegistrationForm = {
  fullName: "Demo User",
  email: "demo@example.com",
  phone: "9876543210",
  companyName: "TechNova",
  password: "DemoPassword@12345",
  confirmPassword: "DemoPassword@12345",
  acceptTerms: true,
  acknowledgePrivacy: true,
};

test("development registration creates no account", async () => {
  const service = createAuthService({
    enabled: false,
  });

  const result = await service.register(
    validRegistrationForm, "jobseeker"
  );

  assert.equal(result.mode, "development");
  assert.equal(result.registered, false);
});

test("development registration makes no API request", async () => {
  let calls = 0;

  const service = createAuthService({
    enabled: false,
    client: {
      async post() {
        calls++;
      },
    },
  });

  await service.register(
    validRegistrationForm, "jobseeker"
  );

  assert.equal(calls, 0);
});

test("calls correct registration endpoint", async () => {
  let requestedEndpoint;

  const service = createAuthService({
    enabled: true,
    client: {
      async post(endpoint) {
        requestedEndpoint = endpoint;

        return {
          status: 201,
          data: { registered: true },
        };
      },
    },
  });

  await service.register(
    validRegistrationForm, "jobseeker"
  );

  assert.equal(requestedEndpoint, "/auth/register");
});

test("sends correct job seeker payload", async () => {
  let requestedPayload;

  const service = createAuthService({
    enabled: true,
    client: {
      async post(endpoint, payload) {
        requestedPayload = payload;

        return {
          status: 201,
          data: { registered: true },
        };
      },
    },
  });

  await service.register(
    validRegistrationForm, "jobseeker"
  );

  assert.equal(requestedPayload.role, "jobseeker");

  assert.equal(
    Object.hasOwn(requestedPayload, "companyName"),
    false
  );

  assert.equal(
    Object.hasOwn(requestedPayload, "confirmPassword"),
    false
  );
});

test("sends correct employer payload", async () => {
  let requestedPayload;

  const service = createAuthService({
    enabled: true,
    client: {
      async post(endpoint, payload) {
        requestedPayload = payload;

        return {
          status: 201,
          data: { registered: true },
        };
      },
    },
  });

  await service.register(
    validRegistrationForm, "employer"
  );

  assert.equal(requestedPayload.role, "employer");
  assert.equal(requestedPayload.companyName, "TechNova");
});

test("returns successful registration result", async () => {
  const service = createAuthService({
    enabled: true,
    client: {
      async post() {
        return {
          status: 201,
          data: { registered: true },
        };
      },
    },
  });

  const result = await service.register(
    validRegistrationForm, "jobseeker"
  );

  assert.equal(result.mode, "api");
  assert.equal(result.registered, true);
});

test("rejects unexpected registration status", async () => {
  const service = createAuthService({
    enabled: true,
    client: {
      async post() {
        return {
          status: 200,
          data: { registered: true },
        };
      },
    },
  });

  await assert.rejects(() =>
    service.register(
      validRegistrationForm, "jobseeker"
    )
  );
});

test("rejects unsuccessful registration response", async () => {
  const service = createAuthService({
    enabled: true,
    client: {
      async post() {
        return {
          status: 201,
          data: { registered: false },
        };
      },
    },
  });

  await assert.rejects(() =>
    service.register(
      validRegistrationForm, "jobseeker"
    )
  );
});

test("propagates registration API errors", async () => {
  const error = {
    response: { status: 409 },
  };

  const service = createAuthService({
    enabled: true,
    client: {
      async post() {
        throw error;
      },
    },
  });

  await assert.rejects(
    () => service.register(
      validRegistrationForm, "jobseeker"
    ),
    (receivedError) => receivedError === error
  );
});

test("invalid registration makes no API request", async () => {
  let calls = 0;

  const service = createAuthService({
    enabled: true,
    client: {
      async post() {
        calls++;
      },
    },
  });

  await assert.rejects(() =>
    service.register({}, "jobseeker")
  );

  assert.equal(calls, 0);
});
