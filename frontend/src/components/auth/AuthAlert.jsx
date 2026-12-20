
import {
  Info,
  CircleCheck,
  CircleAlert,
  TriangleAlert,
  X,
} from "lucide-react";

const variants = {
  info: {
    icon: Info,
    container: "bg-blue-50 border-blue-200",
    text: "text-blue-700",
  },

  success: {
    icon: CircleCheck,
    container: "bg-green-50 border-green-200",
    text: "text-green-700",
  },

  error: {
    icon: CircleAlert,
    container: "bg-red-50 border-red-200",
    text: "text-red-700",
  },

  warning: {
    icon: TriangleAlert,
    container: "bg-amber-50 border-amber-200",
    text: "text-amber-700",
  },
};

function AuthAlert({
  type = "info",
  title,
  message,
  onClose,
  className = "",
}) {
  if (!message) {
    return null;
  }

  const variant =
    variants[type] || variants.info;

  const Icon = variant.icon;

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`flex items-start gap-3 border rounded-xl p-4 ${variant.container} ${variant.text} ${className}`}
    >

      <Icon
        size={21}
        aria-hidden="true"
        className="shrink-0 mt-0.5"
      />

      <div className="flex-1 min-w-0">

        {title && (
          <h3 className="text-sm font-semibold mb-1">
            {title}
          </h3>
        )}

        <p className="text-sm leading-relaxed wrap-break-word">
          {message}
        </p>

      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss message"
          className="shrink-0 rounded-md p-1 hover:bg-black/5 cursor-pointer transition-colors"
        >
          <X size={17} aria-hidden="true" />
        </button>
      )}

    </div>
  );
}

export default AuthAlert;
