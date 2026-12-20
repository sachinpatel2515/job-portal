
import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  Search,
  Bookmark,
  TrendingUp,
  CircleCheck,
  Sparkles,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: Search,
    title: "Discover Career Opportunities",
    description:
      "Explore jobs that match your skills and interests.",
  },
  {
    id: 2,
    icon: Bookmark,
    title: "Save Your Favorite Jobs",
    description:
      "Keep track of opportunities that matter to you.",
  },
  {
    id: 3,
    icon: TrendingUp,
    title: "Build Your Professional Future",
    description:
      "Take the next step in your career journey.",
  },
];

function AuthBranding() {
  return (
    <aside className="relative hidden lg:flex flex-col justify-center overflow-hidden bg-linear-to-br from-blue-600 via-blue-700 to-indigo-900 text-white p-10 xl:p-16 min-w-0">

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-white/10"
      />

      <div
        aria-hidden="true"
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full border border-white/10"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-white/5"
      />

      <div className="relative z-10 max-w-xl mx-auto w-full">

        {/* Brand Logo */}
        <Link
          to="/"
          className="inline-flex items-center gap-3"
        >

          <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">

            <BriefcaseBusiness
              size={27}
              aria-hidden="true"
            />

          </div>

          <span className="text-2xl font-bold">
            JobPortal
          </span>

        </Link>

        {/* Decorative Illustration */}
        <div
          aria-hidden="true"
          className="relative flex items-center justify-center h-56 xl:h-64 my-8"
        >

          <div className="absolute w-52 h-52 rounded-full bg-white/5" />

          <div className="absolute w-40 h-40 rounded-full bg-white/10" />

          {/* Main Job Card */}
          <div className="relative w-full max-w-72 bg-white rounded-2xl shadow-2xl p-5 rotate-[-5deg]">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">

                <BriefcaseBusiness size={25} />

              </div>

              <div className="flex-1 space-y-2">

                <div className="h-3 bg-slate-700 rounded-full w-4/5" />

                <div className="h-2 bg-slate-200 rounded-full w-3/5" />

              </div>

            </div>

            <div className="space-y-2 mt-5">

              <div className="h-2 bg-slate-200 rounded-full w-full" />

              <div className="h-2 bg-slate-200 rounded-full w-3/4" />

            </div>

            <div className="flex gap-2 mt-5">

              <div className="h-8 bg-blue-600 rounded-lg flex-1" />

              <div className="h-8 w-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">

                <Bookmark size={18} />

              </div>

            </div>

          </div>

          {/* Floating Success Card */}
          <div className="absolute bottom-3 right-0 xl:right-4 bg-white text-green-600 rounded-xl shadow-xl p-3 rotate-6">

            <CircleCheck size={32} />

          </div>

          {/* Floating Search Card */}
          <div className="absolute top-3 left-0 xl:left-4 bg-white text-blue-600 rounded-xl shadow-xl p-3 -rotate-12">

            <Search size={28} />

          </div>

        </div>

        {/* Introduction */}
        <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-xs font-medium">

          <Sparkles
            size={16}
            aria-hidden="true"
          />

          Your Career. Your Future.

        </div>

        <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold leading-tight mt-5">

          Your next career
          starts here.

        </h2>

        <p className="text-blue-100 text-sm xl:text-base leading-relaxed mt-4">

          Discover opportunities, explore companies
          and take the next step in your
          professional journey.

        </p>

        {/* Platform Features */}
        <ul className="space-y-5 mt-8">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <li
                key={feature.id}
                className="flex items-start gap-4"
              >

                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">

                  <Icon
                    size={21}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <h3 className="font-semibold text-sm xl:text-base">

                    {feature.title}

                  </h3>

                  <p className="text-xs xl:text-sm text-blue-100 leading-relaxed mt-1">

                    {feature.description}

                  </p>

                </div>

              </li>
            );
          })}

        </ul>

      </div>

    </aside>
  );
}

export default AuthBranding;
