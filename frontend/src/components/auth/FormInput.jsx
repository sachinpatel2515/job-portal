
import { useId } from "react";

import FormLabel from "./FormLabel";
import FormError from "./FormError";

function FormInput({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder = "",
  icon: Icon,
  error = "",
  helperText = "",
  required = false,
  disabled = false,
  autoComplete,
  className = "",
  rightElement,
  ...rest
}) {
  const generatedId = useId();

  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const hasError = Boolean(error);

  const describedBy = [
    helperText ? helperId : null,
    hasError ? errorId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`min-w-0 ${className}`}>

      {/* Input Label */}
      {label && (
        <FormLabel
          htmlFor={inputId}
          required={required}
        >

          {label}

        </FormLabel>
      )}

      {/* Input Wrapper */}
      <div className="relative">

        {/* Left Icon */}
        {Icon && (
          <Icon
            size={20}
            aria-hidden="true"
            className={`absolute top-1/2 left-4 -translate-y-1/2 pointer-events-none ${
              hasError
                ? "text-red-500"
                : "text-slate-400"
            }`}
          />
        )}

        {/* Input Field */}
        <input
          {...rest}
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={hasError}
          aria-describedby={describedBy || undefined}
          className={`
            w-full min-w-0
            border rounded-xl
            py-3.5
            text-sm sm:text-base
            text-slate-800
            placeholder:text-slate-400
            focus:outline-none
            focus:ring-2
            transition-colors duration-200
            disabled:bg-slate-100
            disabled:text-slate-500
            disabled:cursor-not-allowed

            ${Icon ? "pl-12" : "pl-4"}

            ${rightElement ? "pr-12" : "pr-4"}

            ${
              hasError
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
            }
          `}
        />

        {/* Optional Right Element */}
        {rightElement && (
          <div className="absolute top-1/2 right-3 -translate-y-1/2 flex items-center justify-center">

            {rightElement}

          </div>
        )}

      </div>

      {/* Helper Text */}
      {helperText && (
        <p
          id={helperId}
          className="text-xs sm:text-sm text-slate-500 mt-2"
        >

          {helperText}

        </p>
      )}

      {/* Validation Error */}
      <FormError
        id={errorId}
        message={error}
      />

    </div>
  );
}

export default FormInput;
