
const env = import.meta.env ?? {};

const configuredTimeout = Number(
  env.VITE_API_TIMEOUT
);

export const API_CONFIG = Object.freeze({
  baseURL:
    env.VITE_API_BASE_URL || "/api",

  timeout:
    Number.isFinite(configuredTimeout) &&
    configuredTimeout > 0
      ? configuredTimeout
      : 10000,

  authEnabled:
    env.VITE_AUTH_API_ENABLED === "true",
});

export const AUTH_ENDPOINTS = Object.freeze({
  LOGIN: "/auth/login",

  REGISTER: "/auth/register",

  LOGOUT: "/auth/logout",

  CURRENT_USER: "/auth/me",

  FORGOT_PASSWORD: "/auth/forgot-password",

  RESET_PASSWORD: "/auth/reset-password",
});
