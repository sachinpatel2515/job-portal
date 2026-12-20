
import { Building2 } from "lucide-react";

import FormInput from "./FormInput";

function CompanyInfoFields({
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
        Company Information
      </legend>

      <FormInput
        id="register-companyName"
        name="companyName"
        label="Company Name"
        type="text"
        value={formData.companyName}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.companyName}
        placeholder="Enter your company name"
        icon={Building2}
        autoComplete="organization"
        maxLength={150}
        disabled={disabled}
        required
      />

      <p className="text-xs text-slate-500 leading-relaxed">
        You can complete your company profile
        after creating your employer account.
      </p>
    </fieldset>
  );
}

export default CompanyInfoFields;
