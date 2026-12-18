
import { Link } from "react-router-dom";
import {
  Rocket,
  UserRound,
  Building2,
  ArrowRight,
  CircleCheck,
} from "lucide-react";

function CallToAction() {
  const benefits = [
    "Easy Registration",
    "Career Opportunities",
    "Employer Connections",
  ];

  return (
    <section className="bg-slate-50 py-12 md:py-20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main CTA Container */}
        <div className="relative overflow-hidden bg-linear-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20">

          {/* Decorative Elements */}
          <div
            aria-hidden="true"
            className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/10 pointer-events-none"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full bg-indigo-400/20 pointer-events-none"
          />

          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-400/20 blur-3xl pointer-events-none"
          />

          {/* Main Content */}
          <div className="relative z-10">

            {/* Section Heading */}
            <div className="max-w-3xl mx-auto text-center">

              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 border border-white/20 rounded-full text-white text-xs sm:text-sm font-semibold mb-6">

                <Rocket size={18} />

                Your Future Starts Today

              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">

                Ready to Take the Next Step in Your Career?

              </h2>

              <p className="mt-5 text-base md:text-lg text-blue-100 leading-relaxed">

                Discover new opportunities, build your
                professional profile, and connect with
                potential employers. Your next career
                journey starts here.

              </p>

            </div>

            {/* CTA Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-10">

              {/* Job Seeker Card */}
              <article className="group flex flex-col items-center text-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 md:p-8 hover:bg-white/15 hover:-translate-y-1 transition-all duration-300">

                <div className="w-16 h-16 flex items-center justify-center bg-white/15 rounded-2xl text-white mb-5 group-hover:scale-110 transition-transform duration-300">

                  <UserRound size={32} />

                </div>

                <h3 className="text-2xl font-bold text-white">

                  For Job Seekers

                </h3>

                <p className="mt-3 mb-6 text-blue-100 leading-relaxed">

                  Explore career opportunities, showcase
                  your skills, and find jobs that match
                  your professional goals.

                </p>

                <Link
                  to="/register?role=jobseeker"
                  className="group/button mt-auto w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
                >

                  Create Account

                  <ArrowRight
                    size={20}
                    className="group-hover/button:translate-x-1 transition-transform duration-300"
                  />

                </Link>

              </article>

              {/* Employer Card */}
              <article className="group flex flex-col items-center text-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 md:p-8 hover:bg-white/15 hover:-translate-y-1 transition-all duration-300">

                <div className="w-16 h-16 flex items-center justify-center bg-white/15 rounded-2xl text-white mb-5 group-hover:scale-110 transition-transform duration-300">

                  <Building2 size={32} />

                </div>

                <h3 className="text-2xl font-bold text-white">

                  For Employers

                </h3>

                <p className="mt-3 mb-6 text-blue-100 leading-relaxed">

                  Connect with talented professionals,
                  discover potential candidates, and
                  build your dream team.

                </p>

                <Link
                  to="/register?role=employer"
                  className="group/button mt-auto w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-700 transition-colors"
                >

                  Post a Job

                  <ArrowRight
                    size={20}
                    className="group-hover/button:translate-x-1 transition-transform duration-300"
                  />

                </Link>

              </article>

            </div>

            {/* Benefits */}
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mt-10">

              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2 text-blue-100 text-sm"
                >

                  <CircleCheck
                    size={18}
                    className="shrink-0"
                  />

                  {benefit}

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CallToAction;
