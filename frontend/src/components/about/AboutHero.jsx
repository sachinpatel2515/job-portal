
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Sparkles,
  BriefcaseBusiness,
  Building2,
  UsersRound,
  Target,
  TrendingUp,
} from "lucide-react";

import AboutBreadcrumb from "./AboutBreadcrumb";

function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50">

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}

        <div className="pt-6 sm:pt-8">
          <AboutBreadcrumb />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">

          {/* Left Content */}

          <div className="min-w-0 text-center lg:text-left">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100/70 px-4 py-2 text-xs font-semibold text-blue-700 sm:text-sm">

              <Sparkles
                size={16}
                aria-hidden="true"
              />

              About JobPortal

            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">

              Connecting Talent with{" "}

              <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Opportunity.
              </span>

            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">

              We are building a modern recruitment
              platform designed to simplify job
              discovery, empower job seekers and
              connect talented individuals with
              employers.

            </p>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base lg:mx-0">

              Our goal is to make the career journey
              more accessible, efficient and
              meaningful for everyone.

            </p>

            {/* Action Buttons */}

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

              <Link
                to="/jobs"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700"
              >
                Explore Jobs

                <ArrowRight
                  size={19}
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-3.5 font-semibold text-blue-600 transition-colors hover:border-blue-400 hover:bg-blue-50"
              >
                Join JobPortal
              </Link>

            </div>

          </div>

          {/* Right Illustration */}

          <div
            aria-hidden="true"
            className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
          >

            {/* Outer Circles */}

            <div className="absolute inset-[8%] rounded-full border border-dashed border-blue-300" />

            <div className="absolute inset-[19%] rounded-full border border-blue-200 bg-blue-100/50" />

            <div className="absolute inset-[30%] rounded-full bg-blue-200/40 blur-2xl" />

            {/* Connecting Lines */}

            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 h-full w-full text-blue-300"
              fill="none"
            >
              <path
                d="M200 200 L80 80
                   M200 200 L320 80
                   M200 200 L80 320
                   M200 200 L320 320"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 7"
              />
            </svg>

            {/* Center Icon */}

            <div className="relative z-10 flex aspect-square w-[29%] items-center justify-center rounded-3xl bg-linear-to-br from-blue-600 to-indigo-600 text-white shadow-2xl shadow-blue-600/30">

              <BriefcaseBusiness
                className="h-[48%] w-[48%]"
                strokeWidth={1.7}
              />

            </div>

            {/* Job Seekers */}

            <div className="absolute top-[10%] left-[10%] flex aspect-square w-[20%] items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-xl">

              <UsersRound className="h-[45%] w-[45%]" />

            </div>

            {/* Employers */}

            <div className="absolute top-[10%] right-[10%] flex aspect-square w-[20%] items-center justify-center rounded-2xl border border-indigo-100 bg-white text-indigo-600 shadow-xl">

              <Building2 className="h-[45%] w-[45%]" />

            </div>

            {/* Career Goals */}

            <div className="absolute bottom-[10%] left-[10%] flex aspect-square w-[20%] items-center justify-center rounded-2xl border border-emerald-100 bg-white text-emerald-600 shadow-xl">

              <Target className="h-[45%] w-[45%]" />

            </div>

            {/* Career Growth */}

            <div className="absolute right-[10%] bottom-[10%] flex aspect-square w-[20%] items-center justify-center rounded-2xl border border-purple-100 bg-white text-purple-600 shadow-xl">

              <TrendingUp className="h-[45%] w-[45%]" />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutHero;
