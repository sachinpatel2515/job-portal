
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "../../assets/hero.png";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

          {/* Left Content */}
          <div className="text-center lg:text-left">

            {/* Career Label */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              <Sparkles size={16} />
              Your Career Starts Here
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 leading-tight tracking-tight">
              Find Your Dream{" "}
              <span className="text-blue-600">
                Job Today.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Discover exciting career opportunities,
              connect with leading companies, and take
              the next step towards your professional
              future.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8">

              <Link
                to="/jobs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Explore Jobs
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-300"
              >
                Create Account
              </Link>

            </div>

          </div>

          {/* Right Image */}
          <div className="relative flex items-center justify-center">

            <div className="absolute w-3/4 aspect-square bg-blue-200 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

            <img
              src={heroImage}
              alt="Career and job opportunities"
              className="relative z-10 w-full max-w-xl h-auto object-contain"
              fetchPriority="high"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
