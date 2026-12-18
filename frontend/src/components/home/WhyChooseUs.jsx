
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Target,
  Zap,
  TrendingUp,
  CircleCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function WhyChooseUs() {
  const benefits = [
    "Easy and intuitive job search",
    "Personalized career opportunities",
    "Simplified application process",
    "Career-focused platform",
  ];

  const features = [
    {
      id: 1,
      title: "Secure Platform",
      description:
        "Designed with privacy and account security in mind for a better job search experience.",
      icon: ShieldCheck,
      color: "text-blue-600",
      background: "bg-blue-100",
    },
    {
      id: 2,
      title: "Smart Job Search",
      description:
        "Discover relevant job opportunities using keywords, locations, and category filters.",
      icon: Target,
      color: "text-purple-600",
      background: "bg-purple-100",
    },
    {
      id: 3,
      title: "Easy Applications",
      description:
        "A simplified application process designed to help you apply for jobs efficiently.",
      icon: Zap,
      color: "text-orange-600",
      background: "bg-orange-100",
    },
    {
      id: 4,
      title: "Career Growth",
      description:
        "Explore new opportunities that match your skills, interests, and professional goals.",
      icon: TrendingUp,
      color: "text-green-600",
      background: "bg-green-100",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50 py-12 md:py-20">

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">

          {/* Left Content */}
          <div>

            {/* Section Label */}
            <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold uppercase tracking-wider mb-4">

              <Sparkles size={18} />

              Your Career, Our Priority

            </div>

            {/* Section Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">

              Why Choose{" "}

              <span className="text-blue-600">
                JobPortal?
              </span>

            </h2>

            {/* Description */}
            <p className="mt-5 text-base md:text-lg text-slate-500 leading-relaxed">

              We are building a smarter, simpler way
              to discover career opportunities,
              connect with employers, and take the
              next step towards your professional future.

            </p>

            {/* Benefits List */}
            <div className="mt-8 space-y-4">

              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3"
                >

                  <CircleCheck
                    size={22}
                    className="text-green-600 shrink-0"
                  />

                  <span className="text-slate-700 font-medium">
                    {benefit}
                  </span>

                </div>
              ))}

            </div>

            {/* CTA Button */}
            <div className="mt-8">

              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >

                Start Your Journey

                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />

              </Link>

            </div>

          </div>

          {/* Right Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.id}
                  className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >

                  {/* Feature Icon */}
                  <div
                    className={`w-14 h-14 flex items-center justify-center rounded-xl ${feature.background} ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                  >

                    <Icon size={28} strokeWidth={1.8} />

                  </div>

                  {/* Feature Title */}
                  <h3 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">

                    {feature.title}

                  </h3>

                  {/* Feature Description */}
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed">

                    {feature.description}

                  </p>

                </article>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;
