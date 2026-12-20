
import { Link } from "react-router-dom";

import {
  MapPin,
  Users,
  CalendarDays,
  BriefcaseBusiness,
  ArrowRight,
  Building2,
} from "lucide-react";

import CompanyCardInfo from "./CompanyCardInfo";

import {
  getCompanyJobCount,
} from "../../utils/getCompanyDetails";

function CompanyCard({ company }) {

  // Calculate available sample job listings
  const jobCount = getCompanyJobCount(
    company.slug
  );

  // Generate company profile URL
  const companyPath = `/companies/${company.slug}`;

  // Generate company job search URL
  const jobsQuery = new URLSearchParams({
    keyword: company.name,
  }).toString();

  const companyJobsPath = `/jobs?${jobsQuery}`;

  return (
    <article className="group relative flex flex-col h-full min-w-0 bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Company Logo and Job Count */}
      <div className="flex items-start justify-between gap-3">

        {/* Company Logo */}
        <div
          aria-hidden="true"
          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl font-bold shrink-0 group-hover:scale-105 transition-transform duration-300 ${
            company.background || "bg-blue-100"
          } ${
            company.color || "text-blue-600"
          }`}
        >

          {company.initial ||
            company.name?.charAt(0) || (
              <Building2 size={32} />
            )}

        </div>

        {/* Job Count Badge */}
        <div
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
            jobCount > 0
              ? "bg-blue-50 text-blue-700 border border-blue-100"
              : "bg-slate-100 text-slate-500 border border-slate-200"
          }`}
        >

          <BriefcaseBusiness
            size={14}
            aria-hidden="true"
            className="shrink-0"
          />

          {jobCount}{" "}

          {jobCount === 1
            ? "Job Listing"
            : "Job Listings"}

        </div>

      </div>

      {/* Company Name and Industry */}
      <div className="mt-5 min-w-0">

        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 wrap-break-word">

          {company.name}

        </h3>

        <p className="text-sm text-slate-500 mt-1.5 wrap-break-word">

          {company.industry || "Industry not specified"}

        </p>

      </div>

      {/* Company Description */}
      <p className="text-sm text-slate-600 leading-relaxed mt-4 line-clamp-3 wrap-break-word">

        {company.description ||
          "Company description is not available."}

      </p>

      {/* Company Information */}
      <div className="space-y-3 mt-5">

        <CompanyCardInfo
          icon={MapPin}
          value={company.headquarters}
        />

        <CompanyCardInfo
          icon={Users}
          value={company.size}
        />

        <CompanyCardInfo
          icon={CalendarDays}
          value={
            company.founded
              ? `Founded in ${company.founded}`
              : "Founding year not specified"
          }
        />

      </div>

      {/* Card Footer */}
      <div className="mt-auto pt-6">

        <div className="border-t border-slate-200 pt-5 space-y-3">

          {/* View Company Profile */}
          <Link
            to={companyPath}
            aria-label={`View company profile for ${company.name}`}
            className="group/profile flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-3.5 rounded-xl transition-colors duration-300"
          >

            View Company

            <ArrowRight
              size={18}
              aria-hidden="true"
              className="group-hover/profile:translate-x-1 transition-transform"
            />

          </Link>

          {/* Explore Company Jobs */}
          <Link
            to={companyJobsPath}
            aria-label={`Explore jobs at ${company.name}`}
            className="flex items-center justify-center gap-2 w-full border border-blue-200 hover:bg-blue-50 hover:border-blue-400 text-blue-600 text-sm font-semibold px-4 py-3 rounded-xl transition-colors duration-300"
          >

            <BriefcaseBusiness
              size={17}
              aria-hidden="true"
            />

            Explore Jobs

          </Link>

          {/* Sample Company Notice */}
          <p className="text-center text-xs text-slate-500 pt-1">

            Sample Company

          </p>

        </div>

      </div>

    </article>
  );
}

export default CompanyCard;
