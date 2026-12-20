
import { useState } from "react";

import {
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

import FormInput from "./FormInput";

function PasswordInput({
  label = "Password",
  icon = LockKeyhole,
  disabled = false,
  ...props
}) {
  const [showPassword, setShowPassword] =
    useState(false);

  function togglePasswordVisibility() {
    setShowPassword((previous) => !previous);
  }

  return (
    <FormInput
      {...props}
      label={label}
      icon={icon}
      disabled={disabled}
      type={showPassword ? "text" : "password"}
      rightElement={
        <button
          type="button"
          onClick={togglePasswordVisibility}
          disabled={disabled}
          aria-label={
            showPassword
              ? "Hide password"
              : "Show password"
          }
          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >

          {showPassword ? (

            <EyeOff
              size={20}
              aria-hidden="true"
            />

          ) : (

            <Eye
              size={20}
              aria-hidden="true"
            />

          )}

        </button>
      }
    />
  );
}

export default PasswordInput;
