
import { useState } from "react";
import { Mail } from "lucide-react";

import FormInput from "./FormInput";
import PasswordInput from "./PasswordInput";
import LoginOptions from "./LoginOptions";
import LoadingButton from "./LoadingButton";
import AuthAlert from "./AuthAlert";

import useAsyncSubmit from "../../hooks/useAsyncSubmit";

import authService from "../../services/authService";

import {
  validateLoginField,
  validateLoginForm,
  hasValidationErrors,
} from "../../utils/authValidation";

function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});

  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const {
    isLoading,
    error: submitError,
    message,
    execute,
    clearFeedback,
  } = useAsyncSubmit();

  // Handle Input Changes
  function handleChange(event) {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    const fieldValue =
      type === "checkbox" ? checked : value;

    setFormData((previous) => ({
      ...previous,
      [name]: fieldValue,
    }));

    clearFeedback();

    if (touched[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validateLoginField(
          name,
          fieldValue
        ),
      }));
    }
  }

  // Field-Level Validation
  function handleBlur(event) {
    const { name, value } = event.target;

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: validateLoginField(name, value),
    }));
  }

  // Asynchronous Form Submission

  async function handleSubmit(event) {
    event.preventDefault();

    if (isLoading) {
      return;
    }

    clearFeedback();

    const validationErrors =
      validateLoginForm(formData);

    setErrors(validationErrors);

    setTouched({
      email: true,
      password: true,
    });

    if (hasValidationErrors(validationErrors)) {
      const firstInvalidField =
        Object.keys(validationErrors)[0];

      document
        .getElementById(`login-${firstInvalidField}`)
        ?.focus();

      return;
    }

    await execute(() =>
      authService.login(formData)
    );
  }


  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >

      {/* Submission Error */}
      <AuthAlert
        type="error"
        title="Unable to sign in"
        message={submitError}
        onClose={clearFeedback}
      />

      {/* Email Address */}
      <FormInput
        id="login-email"
        name="email"
        label="Email Address"
        type="email"
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.email}
        placeholder="Enter your email"
        icon={Mail}
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        disabled={isLoading}
        required
      />

      {/* Password */}
      <PasswordInput
        id="login-password"
        name="password"
        label="Password"
        value={formData.password}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.password}
        placeholder="Enter your password"
        autoComplete="current-password"
        disabled={isLoading}
        required
      />

      {/* Login Options */}
      <LoginOptions
        rememberMe={formData.rememberMe}
        onChange={handleChange}
        disabled={isLoading}
      />

      {/* Submit Button */}
      <LoadingButton
        isLoading={isLoading}
        loadingText="Signing In..."
      >
        Sign In
      </LoadingButton>

      {/* Submission Information */}
      <AuthAlert
        type="info"
        message={message}
        onClose={clearFeedback}
      />

      {/* Development Notice */}
      <p className="text-xs text-slate-500 text-center leading-relaxed">

        Authentication functionality will be
        available after backend integration.

      </p>

    </form>
  );
}

export default LoginForm;
