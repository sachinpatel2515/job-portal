
import {
  getPasswordStrength,
} from "../../utils/passwordStrength";

const strengthStyles = {
  empty: {
    bar: "bg-slate-200",
    text: "text-slate-500",
  },

  weak: {
    bar: "bg-red-500",
    text: "text-red-600",
  },

  fair: {
    bar: "bg-amber-500",
    text: "text-amber-600",
  },

  good: {
    bar: "bg-blue-500",
    text: "text-blue-600",
  },

  strong: {
    bar: "bg-green-500",
    text: "text-green-600",
  },
};

function PasswordStrengthMeter({
  password = "",
}) {
  const strength =
    getPasswordStrength(password);

  const styles =
    strengthStyles[strength.level];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">
          Password strength
        </span>

        <span
          aria-live="polite"
          className={`text-xs font-semibold ${styles.text}`}
        >
          {strength.label}
        </span>
      </div>

      <div
        role="meter"
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={4}
        aria-valuenow={strength.score}
        aria-valuetext={strength.label}
        className="grid grid-cols-4 gap-1.5"
      >
        {[1, 2, 3, 4].map((segment) => (
          <div
            key={segment}
            aria-hidden="true"
            className={`
              h-1.5 rounded-full
              transition-colors duration-300

              ${
                strength.score >= segment
                  ? styles.bar
                  : "bg-slate-200"
              }
            `}
          />
        ))}
      </div>
    </div>
  );
}

export default PasswordStrengthMeter;
