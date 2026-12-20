
import {
  UserRound,
  Mail,
  Phone,
} from "lucide-react";

import FormInput from "./FormInput";

function PersonalInfoFields({
  formData,
  errors = {},
  onChange,
  onBlur,
  isEmployer = false,
  disabled = false,
}) {
  return (
    <fieldset
      disabled={disabled}
      className="space-y-5"
    >
      <legend className="mb-4 text-base font-semibold text-slate-900">
        Personal Information
      </legend>

      <FormInput
        id="register-fullName"
        name="fullName"
        label="Full Name"
        type="text"
        value={formData.fullName}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.fullName}
        placeholder="Enter your full name"
        icon={UserRound}
        autoComplete="name"
        maxLength={100}
        disabled={disabled}
        required
      />

      <FormInput
        id="register-email"
        name="email"
        label={
          isEmployer
            ? "Work Email"
            : "Email Address"
        }
        type="email"
        value={formData.email}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.email}
        placeholder={
          isEmployer
            ? "Enter your work email"
            : "Enter your email address"
        }
        icon={Mail}
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={254}
        disabled={disabled}
        required
      />

      <FormInput
        id="register-phone"
        name="phone"
        label="Phone Number"
        type="tel"
        value={formData.phone}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.phone}
        placeholder="Enter your 10-digit phone number"
        icon={Phone}
        autoComplete="tel-national"
        inputMode="numeric"
        maxLength={10}
        pattern="[6-9][0-9]{9}"
        disabled={disabled}
        required
      />
    </fieldset>
  );
}

export default PersonalInfoFields;
