
import { Link } from "react-router-dom";

import {
  KeyRound,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

import AuthLayout from "../layouts/AuthLayout";

import AuthHeader from "../components/auth/AuthHeader";

import ForgotPasswordForm from "../components/auth/ForgotPasswordForm";

function ForgotPassword() {
  return (
    <AuthLayout>

      {/* Authentication Header */}
      <AuthHeader
        title="Forgot Password?"
        description="Enter your registered email address to recover access to your JobPortal account."
        icon={KeyRound}
      />

      {/* Recovery Form */}
      <ForgotPasswordForm />

      {/* Security Information */}
      <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4 mt-6">

        <ShieldCheck
          size={22}
          aria-hidden="true"
          className="text-blue-600 shrink-0"
        />

        <div>

          <h2 className="text-sm font-semibold text-slate-800">

            Account Security

          </h2>

          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-1">

            Never share your password or password
            reset link with anyone.

          </p>

        </div>

      </div>

      {/* Back to Login */}
      <div className="border-t border-slate-200 mt-8 pt-6 text-center">

        <Link
          to="/login"
          className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
        >

          <ArrowLeft
            size={18}
            aria-hidden="true"
          />

          Back to Sign In

        </Link>

      </div>

    </AuthLayout>
  );
}

export default ForgotPassword;
