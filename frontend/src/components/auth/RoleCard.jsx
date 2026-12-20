
import { Circle, CircleCheck } from "lucide-react";

function RoleCard({
  value,
  title,
  description,
  icon: Icon,
  selected = false,
  onChange,
  disabled = false,
}) {
  return (
    <label
      className={`
        relative flex flex-col gap-3
        rounded-xl border-2 p-4 sm:p-5
        min-w-0 transition-colors

        focus-within:ring-2
        focus-within:ring-blue-500
        focus-within:ring-offset-2

        ${
          selected
            ? "border-blue-600 bg-blue-50"
            : "border-slate-200 bg-white hover:border-blue-300"
        }

        ${
          disabled
            ? "opacity-60 cursor-not-allowed"
            : "cursor-pointer"
        }
      `}
    >
      <input
        type="radio"
        name="registrationRole"
        value={value}
        checked={selected}
        onChange={() => onChange(value)}
        disabled={disabled}
        className="sr-only"
      />

      <div className="flex items-center justify-between gap-2">
        <div
          className={`
            w-11 h-11 rounded-xl
            flex items-center justify-center

            ${
              selected
                ? "bg-blue-100 text-blue-600"
                : "bg-slate-100 text-slate-500"
            }
          `}
        >
          {Icon && (
            <Icon
              size={23}
              aria-hidden="true"
            />
          )}
        </div>

        {selected ? (
          <CircleCheck
            size={20}
            className="text-blue-600 shrink-0"
            aria-hidden="true"
          />
        ) : (
          <Circle
            size={20}
            className="text-slate-300 shrink-0"
            aria-hidden="true"
          />
        )}
      </div>

      <div>
        <span className="block font-semibold text-slate-900">
          {title}
        </span>

        <span className="block mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed">
          {description}
        </span>
      </div>
    </label>
  );
}

export default RoleCard;
