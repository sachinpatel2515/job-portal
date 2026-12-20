
import apiClient from "./apiClient.js";

import {
  API_CONFIG,
  AUTH_ENDPOINTS,
} from "../config/apiConfig.js";

// Prepare Login Request Data
export function buildLoginPayload(formData = {}) {
  return {
    email:
      typeof formData.email === "string"
        ? formData.email.trim()
        : "",

    password:
      typeof formData.password === "string"
        ? formData.password
        : "",

    rememberMe:
      formData.rememberMe === true,
  };
}

// Prepare Password Recovery Data
export function buildForgotPasswordPayload(email) {
  return {
    email:
      typeof email === "string"
        ? email.trim()
        : "",
  };
}

// Authentication Service Factory
export function createAuthService({
  client = apiClient,
  enabled = API_CONFIG.authEnabled,
} = {}) {

  // Login
  async function login(formData) {
    if (!enabled) {
      return {
        mode: "development",
        authenticated: false,
        message:
          "Validation passed. Backend authentication is not connected yet.",
      };
    }

    const payload =
      buildLoginPayload(formData);

    const response = await client.post(
      AUTH_ENDPOINTS.LOGIN,
      payload
    );

    return {
      mode: "api",
      data: response.data,
    };
  }

  // Forgot Password
  async function forgotPassword(email) {
    if (!enabled) {
      return {
        mode: "development",
        message:
          "Email validated. Password recovery service is not connected yet.",
      };
    }

    const payload =
      buildForgotPasswordPayload(email);

    await client.post(
      AUTH_ENDPOINTS.FORGOT_PASSWORD,
      payload
    );

    return {
      mode: "api",
      message:
        "If an account exists with this email address, password reset instructions will be sent.",
    };
  }

  return {
    login,
    forgotPassword,
  };
}

const authService = createAuthService();

export default authService;
