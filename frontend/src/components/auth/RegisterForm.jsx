
import { useState } from "react";

import {
  Link,
  useSearchParams,
} from "react-router-dom";

import RoleSelector from "./RoleSelector";
import AuthAlert from "./AuthAlert";
import PersonalInfoFields from "./PersonalInfoFields";
import CompanyInfoFields from "./CompanyInfoFields";
import RegistrationPasswordFields from "./RegistrationPasswordFields";
import RegistrationTerms from "./RegistrationTerms";
import LoadingButton from "./LoadingButton";

import useRegistrationForm from "../../hooks/useRegistrationForm";
import useAsyncSubmit from "../../hooks/useAsyncSubmit";

import authService from "../../services/authService";

import {
  API_CONFIG,
} from "../../config/apiConfig";

import {
  REGISTRATION_ROLES,
  normalizeRegistrationRole,
  isValidRegistrationRole,
} from "../../utils/registrationRole";

function RegisterForm() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const [registered, setRegistered] =
    useState(false);

  const role = normalizeRegistrationRole(
    searchParams.get("role")
  );

  const isEmployer =
    role === REGISTRATION_ROLES.EMPLOYER;

  const {
    formData,
    errors,
    handleChange,
    handleBlur,
    validateForm,
    resetForm,
  } = useRegistrationForm(role);

  const {
    isLoading,
    error: submitError,
    message,
    execute,
    clearFeedback,
  } = useAsyncSubmit();

  function handleRoleChange(selectedRole) {
    if (
      isLoading ||
      !isValidRegistrationRole(selectedRole)
    ) {
      return;
    }

    clearFeedback();

    setSearchParams(
      (previousParams) => {
        const nextParams =
          new URLSearchParams(previousParams);

        nextParams.set("role", selectedRole);

        return nextParams;
      },
      { replace: true }
    );
  }

  function handleFieldChange(event) {
    if (isLoading) {
      return;
    }

    clearFeedback();

    handleChange(event);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isLoading || registered) {
      return;
    }

    clearFeedback();

    const result = validateForm();

    if (!result.isValid) {
      const firstInvalidField =
        Object.keys(result.errors)[0];

      document
        .getElementById(
          `register-${firstInvalidField}`
        )
        ?.focus();

      return;
    }

    const submission = await execute(() =>
      authService.register(formData, role)
    );

    if (
      submission.ok &&
      submission.data?.mode === "api" &&
      submission.data?.registered === true
    ) {
      resetForm();
      setRegistered(true);
    }
  }

  if (registered) {
    return (
      <div className="space-y-6">
        <AuthAlert
          type="success"
          title="Account Created Successfully"
          message="Your account has been created. Please sign in to continue."
        />

        <Link
          to="/login"
          className="
            flex items-center justify-center
            w-full rounded-xl bg-blue-600
            px-5 py-3.5 font-semibold
            text-white hover:bg-blue-700
            transition-colors
          "
        >
          Continue to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isLoading}
      className="space-y-6"
    >
      <AuthAlert
        type="error"
        title="Unable to register"
        message={submitError}
        onClose={clearFeedback}
      />

      <RoleSelector
        value={role}
        onChange={handleRoleChange}
        disabled={isLoading}
      />

      <AuthAlert
        type="info"
        title={
          isEmployer
            ? "Register as an Employer"
            : "Register as a Job Seeker"
        }
        message={
          isEmployer
            ? "Create your company profile, publish jobs and manage applicants."
            : "Explore career opportunities, save jobs and apply for suitable positions."
        }
      />

      <div className="border-t border-slate-200 pt-6">
        <PersonalInfoFields
          formData={formData}
          errors={errors}
          onChange={handleFieldChange}
          onBlur={handleBlur}
          isEmployer={isEmployer}
          disabled={isLoading}
        />
      </div>

      {isEmployer && (
        <div className="border-t border-slate-200 pt-6">
          <CompanyInfoFields
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
            onBlur={handleBlur}
            disabled={isLoading}
          />
        </div>
      )}

      <div className="border-t border-slate-200 pt-6">
        <RegistrationPasswordFields
          formData={formData}
          errors={errors}
          onChange={handleFieldChange}
          onBlur={handleBlur}
          disabled={isLoading}
        />
      </div>

      <div className="border-t border-slate-200 pt-6">
        <RegistrationTerms
          formData={formData}
          errors={errors}
          onChange={handleFieldChange}
          disabled={isLoading}
        />
      </div>

      <LoadingButton
        isLoading={isLoading}
        loadingText="Creating Account..."
      >
        Create Account
      </LoadingButton>

      <AuthAlert
        type="info"
        title="Registration Validation Passed"
        message={message}
        onClose={clearFeedback}
      />

      {!API_CONFIG.authEnabled && (
        <p className="text-xs text-slate-500 text-center leading-relaxed">
          Registration is currently in development.
          No real account will be created.
        </p>
      )}
    </form>
  );
}

export default RegisterForm;
