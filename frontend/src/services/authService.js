
import apiClient from "./apiClient.js";

import {
  API_CONFIG,
  AUTH_ENDPOINTS,
} from "../config/apiConfig.js";

import {
  buildRegistrationPayload,
} from "../utils/registrationPayload.js";

export function buildLoginPayload(
  formData = {}
) {
  return {
    email:
      typeof formData?.email === "string"
        ? formData.email.trim()
        : "",

    password:
      typeof formData?.password === "string"
        ? formData.password
        : "",

    rememberMe:
      formData?.rememberMe === true,
  };
}

export function buildForgotPasswordPayload(
  email
) {
  return {
    email:
      typeof email === "string"
        ? email.trim()
        : "",
  };
}

export function createAuthService({
  client = apiClient,
  enabled = API_CONFIG.authEnabled,
} = {}) {
  return {
    async login(formData) {
      const payload =
        buildLoginPayload(formData);

      if (!enabled) {
        return {
          mode: "development",
          authenticated: false,
          message:
            "Validation passed. Backend authentication is not connected yet.",
        };
      }

      const response = await client.post(
        AUTH_ENDPOINTS.LOGIN,
        payload
      );

      return {
        mode: "api",
        data: response.data,
      };
    },

    async register(formData, role) {
      const payload =
        buildRegistrationPayload(
          formData,
          role
        );

      if (!enabled) {
        return {
          mode: "development",
          registered: false,
          message:
            "Registration validation passed. Backend account creation is not connected yet.",
        };
      }

      const response = await client.post(
        AUTH_ENDPOINTS.REGISTER,
        payload
      );

      if (
        response.status !== 201 ||
        response.data?.registered !== true
      ) {
        throw new Error(
          "Unexpected registration response."
        );
      }

      return {
        mode: "api",
        registered: true,
        message:
          "Your account has been created successfully. Please sign in.",
      };
    },

    async forgotPassword(email) {
      const payload =
        buildForgotPasswordPayload(email);

      if (!enabled) {
        return {
          mode: "development",
          message:
            "Email validated. Password recovery service is not connected yet.",
        };
      }

      await client.post(
        AUTH_ENDPOINTS.FORGOT_PASSWORD,
        payload
      );

      return {
        mode: "api",
        message:
          "If an account exists with this email address, password reset instructions will be sent.",
      };
    },
  };
}

const authService = createAuthService();

export default authService;
