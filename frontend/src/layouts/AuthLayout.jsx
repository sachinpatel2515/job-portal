
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  BriefcaseBusiness,
} from "lucide-react";

import AuthBranding from "../components/auth/AuthBranding";

function AuthLayout({ children }) {
  return (
    <main className="bg-slate-50 min-h-[calc(100dvh-80px)]">

      <div className="max-w-400 mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100dvh-80px)]">

        {/* LEFT SIDE - Branding */}
        <AuthBranding />

        {/* RIGHT SIDE - Authentication Content */}
        <section className="flex flex-col justify-center bg-white px-5 py-10 sm:px-10 sm:py-14 lg:px-12 xl:px-20 min-w-0">

          <div className="w-full max-w-md mx-auto">

            {/* Back Navigation */}
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors mb-8"
            >

              <ArrowLeft
                size={18}
                aria-hidden="true"
                className="group-hover:-translate-x-1 transition-transform"
              />

              Back to Home

            </Link>

            {/* Mobile Brand */}
            <Link
              to="/"
              className="flex lg:hidden items-center gap-3 mb-8"
            >

              <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center">

                <BriefcaseBusiness
                  size={24}
                  aria-hidden="true"
                />

              </div>

              <span className="text-2xl font-bold text-slate-900">

                Job<span className="text-blue-600">Portal</span>

              </span>

            </Link>

            {/* Dynamic Authentication Content */}
            {children}

            {/* Copyright */}
            <p className="text-xs text-slate-400 text-center mt-10">

              © {new Date().getFullYear()} JobPortal.
              All rights reserved.

            </p>

          </div>

        </section>

      </div>

    </main>
  );
}

export default AuthLayout;
