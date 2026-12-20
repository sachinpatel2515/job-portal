
import { useId } from "react";

import FormError from "./FormError";

function FormCheckbox({
  id,
  name,
  label,
  checked = false,
  onChange,
  required = false,
  disabled = false,
  error = "",
  className = "",
}) {
  const generatedId = useId();

  const checkboxId = id || generatedId;
  const errorId = `${checkboxId}-error`;

  return (
    <div className={`min-w-0 ${className}`}>

      <label
        htmlFor={checkboxId}
        className={`flex items-start gap-2.5 ${
          disabled
            ? "cursor-not-allowed opacity-60"
            : "cursor-pointer"
        }`}
      >

        <input
          id={checkboxId}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? errorId : undefined
          }
          className="w-4 h-4 mt-0.5 shrink-0 accent-blue-600 rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-not-allowed"
        />

        <span className="text-sm text-slate-600 leading-relaxed">

          {label}

          {required && (
            <span
              className="text-red-500 ml-1"
              aria-hidden="true"
            >
              *
            </span>
          )}

        </span>

      </label>

      <FormError
        id={errorId}
        message={error}
      />

    </div>
  );
}

export default FormCheckbox;
