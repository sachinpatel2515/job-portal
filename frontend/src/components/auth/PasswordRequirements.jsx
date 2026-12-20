
import {
  Circle,
  CircleCheck,
  ShieldCheck,
} from "lucide-react";

import {
  PASSWORD_POLICY,
  getPasswordRequirements,
} from "../../utils/passwordStrength";

const requirementItems = [
  {
    key: "minLength",
    label: `At least ${PASSWORD_POLICY.MIN_LENGTH} characters`,
    required: true,
  },
  {
    key: "maxLength",
    label: `No more than ${PASSWORD_POLICY.MAX_LENGTH} characters`,
    required: true,
  },
  {
    key: "notBlank",
    label: "Not entirely whitespace",
    required: true,
  },
  {
    key: "uppercase",
    label: "One uppercase letter",
    required: false,
  },
  {
    key: "lowercase",
    label: "One lowercase letter",
    required: false,
  },
  {
    key: "number",
    label: "One number",
    required: false,
  },
  {
    key: "specialCharacter",
    label: "One special character",
    required: false,
  },
];

function PasswordRequirements({
  password = "",
}) {
  const requirements =
    getPasswordRequirements(password);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center gap-2 mb-3">
        <ShieldCheck
          size={18}
          className="text-blue-600"
          aria-hidden="true"
        />

        <h3 className="text-sm font-semibold text-slate-800">
          Password Requirements
        </h3>
      </div>

      <ul className="space-y-2">
        {requirementItems.map((item) => {
          const satisfied =
            requirements[item.key];

          const Icon = satisfied
            ? CircleCheck
            : Circle;

          return (
            <li
              key={item.key}
              className="flex items-start gap-2"
            >
              <Icon
                size={15}
                aria-hidden="true"
                className={`
                  shrink-0 mt-0.5

                  ${
                    satisfied
                      ? "text-green-600"
                      : "text-slate-400"
                  }
                `}
              />

              <span
                className={`
                  flex-1 text-xs leading-relaxed

                  ${
                    satisfied
                      ? "text-green-700"
                      : "text-slate-600"
                  }
                `}
              >
                {item.label}

                <span className="sr-only">
                  {satisfied
                    ? " — satisfied"
                    : " — not satisfied"}
                </span>
              </span>

              {!item.required && (
                <span className="text-[10px] text-slate-500">
                  Optional
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default PasswordRequirements;
