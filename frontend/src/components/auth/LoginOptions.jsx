
import { Link } from "react-router-dom";

import FormCheckbox from "./FormCheckbox";

function LoginOptions({
  rememberMe = false,
  onChange,
  disabled = false,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">

      {/* Remember Me */}
      <FormCheckbox
        id="login-remember-me"
        name="rememberMe"
        label="Remember me"
        checked={rememberMe}
        onChange={onChange}
        disabled={disabled}
      />

      {/* Forgot Password */}
      {disabled ? (

        <span className="text-sm font-semibold text-slate-400">

          Forgot Password?

        </span>

      ) : (

        <Link
          to="/forgot-password"
          className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
        >

          Forgot Password?

        </Link>

      )}

    </div>
  );
}

export default LoginOptions;
