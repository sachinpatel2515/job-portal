
import { CircleAlert } from "lucide-react";

function FormError({
  message,
  id,
  className = "",
}) {
  if (!message) {
    return null;
  }

  return (
    <p
      id={id}
      role="alert"
      className={`flex items-start gap-1.5 text-xs sm:text-sm text-red-600 mt-2 ${className}`}
    >

      <CircleAlert
        size={15}
        aria-hidden="true"
        className="shrink-0 mt-0.5"
      />

      <span className="wrap-break-word min-w-0">

        {message}

      </span>

    </p>
  );
}

export default FormError;
