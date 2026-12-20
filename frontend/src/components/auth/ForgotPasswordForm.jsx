
import { useState } from "react";
import { Mail } from "lucide-react";

import FormInput from "./FormInput";
import LoadingButton from "./LoadingButton";
import AuthAlert from "./AuthAlert";

import useAsyncSubmit from "../../hooks/useAsyncSubmit";

import authService from "../../services/authService";

import {
  validateEmail,
} from "../../utils/authValidation";

function ForgotPasswordForm() {
  const [email, setEmail] = useState("");

  const [error, setError] = useState("");

  const [touched, setTouched] =
    useState(false);

  const {
    isLoading,
    error: submitError,
    message,
    execute,
    clearFeedback,
  } = useAsyncSubmit();

  // Handle Email Changes
  function handleChange(event) {
    const value = event.target.value;

    setEmail(value);

    clearFeedback();

    if (touched) {
      setError(validateEmail(value));
    }
  }

  // Validate on Blur
  function handleBlur(event) {
    setTouched(true);

    setError(
      validateEmail(event.target.value)
    );
  }

  // Handle Asynchronous Submission

  async function handleSubmit(event) {
    event.preventDefault();

    if (isLoading) {
      return;
    }

    setTouched(true);

    clearFeedback();

    const validationError =
      validateEmail(email);

    setError(validationError);

    if (validationError) {
      document
        .getElementById("forgot-password-email")
        ?.focus();

      return;
    }

    await execute(() =>
      authService.forgotPassword(email)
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
        title="Unable to process request"
        message={submitError}
        onClose={clearFeedback}
      />

      {/* Email Address */}
      <FormInput
        id="forgot-password-email"
        name="email"
        label="Email Address"
        type="email"
        value={email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={error}
        icon={Mail}
        placeholder="Enter your registered email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        helperText="Enter the email address associated with your account."
        disabled={isLoading}
        required
      />

      {/* Submit Button */}
      <LoadingButton
        isLoading={isLoading}
        loadingText="Sending Reset Link..."
      >
        Send Reset Link
      </LoadingButton>

      {/* Submission Information */}
      <AuthAlert
        type="info"
        message={message}
        onClose={clearFeedback}
      />

      {/* Development Notice */}
      <p className="text-xs text-slate-500 text-center leading-relaxed">

        Password recovery will be available
        after backend integration.

      </p>

    </form>
  );
}

export default ForgotPasswordForm;
