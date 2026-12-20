
import {
  LoaderCircle,
  ArrowRight,
} from "lucide-react";

function LoadingButton({
  children,
  isLoading = false,
  loadingText = "Please wait...",
  disabled = false,
  type = "submit",
  icon: Icon = ArrowRight,
  className = "",
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={`group flex items-center justify-center gap-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:bg-blue-600 ${className}`}
    >

      {isLoading ? (
        <>
          <LoaderCircle
            size={21}
            aria-hidden="true"
            className="motion-safe:animate-spin"
          />

          <span>{loadingText}</span>
        </>
      ) : (
        <>
          <span>{children}</span>

          {Icon && (
            <Icon
              size={19}
              aria-hidden="true"
              className="motion-safe:group-hover:translate-x-1 transition-transform"
            />
          )}
        </>
      )}

    </button>
  );
}

export default LoadingButton;
