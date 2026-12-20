
import { useState } from "react";

import { ShieldCheck } from "lucide-react";

import FormCheckbox from "./FormCheckbox";
import PolicyDialog from "./PolicyDialog";

import {
  registrationPolicies,
} from "../../data/registrationPolicies";

function RegistrationTerms({
  formData,
  errors = {},
  onChange,
  disabled = false,
}) {
  const [activePolicy, setActivePolicy] =
    useState(null);

  return (
    <fieldset
      disabled={disabled}
      className="space-y-4"
    >
      <legend className="mb-4 text-base font-semibold text-slate-900">
        Terms & Privacy
      </legend>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck
            size={20}
            className="text-blue-600"
            aria-hidden="true"
          />

          <p className="text-sm font-semibold text-slate-800">
            Your Privacy Matters
          </p>
        </div>

        <div className="space-y-2">
          <FormCheckbox
            id="register-acceptTerms"
            name="acceptTerms"
            label="I agree to the Terms and Conditions."
            checked={formData.acceptTerms}
            onChange={onChange}
            error={errors.acceptTerms}
            disabled={disabled}
            required
          />

          <button
            type="button"
            disabled={disabled}
            onClick={() =>
              setActivePolicy("terms")
            }
            className="ml-7 text-xs font-medium text-blue-600 hover:underline"
          >
            Read Terms and Conditions
          </button>
        </div>

        <div className="space-y-2">
          <FormCheckbox
            id="register-acknowledgePrivacy"
            name="acknowledgePrivacy"
            label="I acknowledge the Privacy Policy."
            checked={
              formData.acknowledgePrivacy
            }
            onChange={onChange}
            error={
              errors.acknowledgePrivacy
            }
            disabled={disabled}
            required
          />

          <button
            type="button"
            disabled={disabled}
            onClick={() =>
              setActivePolicy("privacy")
            }
            className="ml-7 text-xs font-medium text-blue-600 hover:underline"
          >
            Read Privacy Policy
          </button>
        </div>

        <p className="text-xs leading-relaxed text-slate-500">
          These policies are development drafts
          and will be finalized before production.
        </p>
      </div>

      <PolicyDialog
        policy={
          registrationPolicies[activePolicy] ??
          null
        }
        onClose={() =>
          setActivePolicy(null)
        }
      />
    </fieldset>
  );
}

export default RegistrationTerms;
