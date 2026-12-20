
import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  scrollToSection,
} from "../../utils/scrollToSection";

function CompanyCareerCard({ company }) {
  const jobCount = company.jobCount ?? 0;
  function handleExploreJobs() {
  scrollToSection("company-jobs");
}

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl p-6 sm:p-8 text-white shadow-sm">

      {/* Decorative Shapes */}
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full border border-white/15"
      />

      <div
        aria-hidden="true"
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full border border-white/15"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-12 w-48 h-48 rounded-full bg-white/5"
      />

      {/* Card Content */}
      <div className="relative z-10">

        <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">

          <BriefcaseBusiness
            size={28}
            aria-hidden="true"
          />

        </div>

        <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5 text-xs font-medium mt-5">

          <Sparkles
            size={14}
            aria-hidden="true"
          />

          Career Opportunities

        </div>

        <h2 className="text-2xl font-bold mt-4 wrap-break-word">

          Join {company.name}

        </h2>

        <p className="text-sm text-blue-100 leading-relaxed mt-3">

          Explore career opportunities and discover
          your next professional challenge at{" "}
          {company.name}.

        </p>

        {/* Job Count */}
        <div className="bg-white/10 border border-white/15 rounded-xl p-4 mt-6">

          <p className="text-3xl font-bold">
            {jobCount}
          </p>

          <p className="text-sm text-blue-100 mt-1">

            {jobCount === 1
              ? "Sample Job Listing"
              : "Sample Job Listings"}

          </p>

        </div>

        {/* Navigation Button */}

        {jobCount > 0 ? (

          <button
            type="button"
            onClick={handleExploreJobs}
            aria-controls="company-jobs"
            className="group flex items-center justify-center gap-2 w-full bg-white hover:bg-blue-50 text-blue-700 font-semibold rounded-xl px-4 py-3.5 mt-6 transition-colors cursor-pointer"
          >

            Explore Company Jobs

            <ArrowRight
              size={18}
              aria-hidden="true"
              className="group-hover:translate-x-1 transition-transform shrink-0"
            />

          </button>

        ) : (

          <Link
            to="/jobs"
            className="group flex items-center justify-center gap-2 w-full bg-white hover:bg-blue-50 text-blue-700 font-semibold rounded-xl px-4 py-3.5 mt-6 transition-colors"
          >

            Browse All Jobs

            <ArrowRight
              size={18}
              aria-hidden="true"
              className="group-hover:translate-x-1 transition-transform shrink-0"
            />

          </Link>

        )}


      </div>

    </section>
  );
}

export default CompanyCareerCard;
