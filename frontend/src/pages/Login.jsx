
import { Link } from "react-router-dom";

import { LogIn } from "lucide-react";

import AuthLayout from "../layouts/AuthLayout";

import AuthHeader from "../components/auth/AuthHeader";
import LoginForm from "../components/auth/LoginForm";

function Login() {
  return (
    <AuthLayout>

      {/* Authentication Header */}
      <AuthHeader
        title="Welcome Back!"
        description="Sign in to your JobPortal account and continue your career journey."
        icon={LogIn}
      />

      {/* Login Form */}
      <LoginForm />

      {/* Registration Navigation */}
      <div className="border-t border-slate-200 mt-8 pt-6">

        <p className="text-sm text-slate-500 text-center">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >

            Create Account

          </Link>

        </p>

      </div>

    </AuthLayout>
  );
}

export default Login;
