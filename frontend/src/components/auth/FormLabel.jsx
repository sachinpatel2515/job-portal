
function FormLabel({
  htmlFor,
  children,
  required = false,
  className = "",
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-sm font-semibold text-slate-700 mb-2 ${className}`}
    >

      {children}

      {required && (
        <span
          className="text-red-500 ml-1"
          aria-hidden="true"
        >
          *
        </span>
      )}

    </label>
  );
}

export default FormLabel;
