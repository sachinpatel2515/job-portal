
import { useEffect } from "react";

import {
  CircleCheck,
  CircleAlert,
  Info,
  X,
} from "lucide-react";

const variants = {
  success: {
    icon: CircleCheck,
    style: "bg-green-50 border-green-200 text-green-800",
    iconStyle: "text-green-600",
  },
  error: {
    icon: CircleAlert,
    style: "bg-red-50 border-red-200 text-red-800",
    iconStyle: "text-red-600",
  },
  info: {
    icon: Info,
    style: "bg-blue-50 border-blue-200 text-blue-800",
    iconStyle: "text-blue-600",
  },
};

function Toast({
  message,
  type = "success",
  onClose,
  duration = 3500,
}) {

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);

  }, [message, duration, onClose]);

  if (!message) return null;

  const variant = variants[type] || variants.info;

  const Icon = variant.icon;

  return (
    <div
      className="fixed top-24 right-4 sm:right-6 left-4 sm:left-auto z-50 sm:max-w-sm"
    >

      <div
        role={type === "error" ? "alert" : "status"}
        aria-atomic="true"
        className={`flex items-start gap-3 border rounded-xl shadow-lg p-4 ${variant.style}`}
      >

        <Icon
          size={22}
          className={`shrink-0 ${variant.iconStyle}`}
          aria-hidden="true"
        />

        <p className="flex-1 min-w-0 text-sm font-medium leading-relaxed wrap-break-word">
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="shrink-0 p-1 rounded-md hover:bg-black/5 cursor-pointer"
        >
          <X size={17} aria-hidden="true" />
        </button>

      </div>

    </div>
  );
}

export default Toast;
