
import PasswordInput from "./PasswordInput";

import PasswordStrengthMeter from "./PasswordStrengthMeter";

import PasswordRequirements from "./PasswordRequirements";

import PasswordMatchIndicator from "./PasswordMatchIndicator";

function RegistrationPasswordFields({
  formData,
  errors = {},
  onChange,
  onBlur,
  disabled = false,
}) {
  return (
    <fieldset
      disabled={disabled}
      className="space-y-5"
    >
      <legend className="mb-4 text-base font-semibold text-slate-900">
        Account Security
      </legend>

      {/* Password Field */}

      <PasswordInput
        id="register-password"
        name="password"
        label="Password"
        value={formData.password}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.password}
        placeholder="Create a strong password"
        autoComplete="new-password"
        disabled={disabled}
        required
      />

      {/* Strength Meter */}

      <PasswordStrengthMeter
        password={formData.password}
      />

      {/* Requirements Checklist */}

      <PasswordRequirements
        password={formData.password}
      />

      {/* Confirmation Field */}

      <PasswordInput
        id="register-confirmPassword"
        name="confirmPassword"
        label="Confirm Password"
        value={formData.confirmPassword}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.confirmPassword}
        placeholder="Re-enter your password"
        autoComplete="new-password"
        disabled={disabled}
        required
      />

      {/* Password Matching Feedback */}

      {!errors.confirmPassword && (
        <PasswordMatchIndicator
          password={formData.password}
          confirmPassword={
            formData.confirmPassword
          }
        />
      )}

      <p className="text-xs text-slate-500 leading-relaxed">
        Use a long, unique password or passphrase
        that you do not use on other websites.
      </p>
    </fieldset>
  );
}

export default RegistrationPasswordFields;
