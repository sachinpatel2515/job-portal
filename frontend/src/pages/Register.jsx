
import { Link } from "react-router-dom";

import { UserRoundPlus } from "lucide-react";

import AuthLayout from "../layouts/AuthLayout";

import AuthHeader from "../components/auth/AuthHeader";

import RegisterForm from "../components/auth/RegisterForm";

function Register() {
  return (
    <AuthLayout>
      <AuthHeader
        title="Create Your Account"
        description="Join JobPortal and take the next step in your professional journey."
        icon={UserRoundPlus}
      />

      <RegisterForm />

      <div className="mt-8 pt-6 border-t border-slate-200 text-center">
        <p className="text-sm text-slate-500">
          Already have an account?

          <Link
            to="/login"
            className="ml-1 font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Register;
