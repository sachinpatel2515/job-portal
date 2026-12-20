
import {
  CircleCheck,
  CircleAlert,
} from "lucide-react";

import {
  doPasswordsMatch,
} from "../../utils/passwordStrength";

function PasswordMatchIndicator({
  password = "",
  confirmPassword = "",
}) {
  if (!confirmPassword) {
    return null;
  }

  const matches = doPasswordsMatch(
    password,
    confirmPassword
  );

  const Icon = matches
    ? CircleCheck
    : CircleAlert;

  return (
    <div
      role="status"
      className={`
        flex items-center gap-2 text-xs

        ${
          matches
            ? "text-green-600"
            : "text-red-600"
        }
      `}
    >
      <Icon
        size={15}
        className="shrink-0"
        aria-hidden="true"
      />

      <span>
        {matches
          ? "Passwords match"
          : "Passwords do not match"}
      </span>
    </div>
  );
}

export default PasswordMatchIndicator;
