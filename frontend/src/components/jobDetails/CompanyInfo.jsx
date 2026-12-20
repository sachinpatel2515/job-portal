
import { Link } from "react-router-dom";

import {
  Building2,
  Building,
  MapPin,
  Users,
  CalendarDays,
  BriefcaseBusiness,
  ArrowRight,
  Info,
} from "lucide-react";

import CompanyInfoItem from "./CompanyInfoItem";

import {
  getCompanyDetails,
  getCompanyJobCount,
} from "../../utils/getCompanyDetails";

function CompanyInfo({ job }) {

  const company = getCompanyDetails(job.company);

  const jobCount = getCompanyJobCount(job.company);

  // Fallback when a company record is unavailable
  const companyName = company?.name || job.company;

  const companyDescription =
    company?.description ||
    job.companyDescription ||
    "Company information is not available.";

  const companyIndustry =
    company?.industry ||
    job.industry ||
    "Not specified";

  const companyItems = [
    {
      id: "size",
      icon: Users,
      label: "Company Size",
      value: company?.size,
    },
    {
      id: "founded",
      icon: CalendarDays,
      label: "Founded",
      value: company?.founded,
    },
    {
      id: "industry",
      icon: Building,
      label: "Industry",
      value: companyIndustry,
    },
    {
      id: "jobs",
      icon: BriefcaseBusiness,
      label: "Sample Job Listings",
      value: company
        ? `${jobCount} ${jobCount === 1 ? "Listing" : "Listings"
        }`
        : "Not specified",
    },
  ];

  const companyJobsQuery = new URLSearchParams({
    keyword: companyName,
  }).toString();

  return (
    <section
      aria-labelledby="company-info-heading"
      className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm p-5 sm:p-8 lg:p-10 min-w-0"
    >

      {/* Section Heading */}
      <div className="flex items-center gap-3 mb-6">

        <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">

          <Building2
            size={23}
            aria-hidden="true"
          />

        </div>

        <h2
          id="company-info-heading"
          className="text-xl sm:text-2xl font-bold text-slate-900"
        >
          About the Company
        </h2>

      </div>

      <div className="border-t border-slate-200 pt-6">

        {/* Company Identity */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">

          {/* Company Logo */}
          <div
            aria-hidden="true"
            className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl font-bold shrink-0 ${company?.background ||
              job.background ||
              "bg-blue-100"
              } ${company?.color ||
              job.color ||
              "text-blue-600"
              }`}
          >
            {company?.initial ||
              job.initial ||
              companyName?.charAt(0)}
          </div>

          {/* Company Information */}
          <div className="flex-1 min-w-0">

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 wrap-break-word">
              {companyName}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
              {companyIndustry}
            </p>

            {company?.headquarters && (
              <div className="flex items-start gap-2 text-sm text-slate-500 mt-2">

                <MapPin
                  size={17}
                  className="shrink-0 mt-0.5"
                  aria-hidden="true"
                />

                <span className="wrap-break-word">
                  {company.headquarters}
                </span>

              </div>
            )}

            <span className="inline-flex bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1 rounded-full mt-3">
              Sample Company
            </span>

          </div>

        </div>

        {/* Company Description */}
        <p className="text-sm sm:text-base text-slate-600 leading-8 mt-6 whitespace-pre-line wrap-break-word">
          {companyDescription}
        </p>

        {/* Company Statistics */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6">

          {companyItems.map((item) => (

            <CompanyInfoItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              value={item.value}
            />

          ))}

        </dl>

        {/* Explore Company Jobs */}
        <Link
          to={`/jobs?${companyJobsQuery}`}
          className="group flex items-center justify-center gap-2 w-full border border-blue-200 bg-blue-50 hover:bg-blue-600 hover:border-blue-600 text-blue-700 hover:text-white font-semibold rounded-xl px-5 py-3.5 mt-6 transition-colors duration-300"
        >

          Explore Company Jobs

          <ArrowRight
            size={19}
            className="shrink-0 group-hover:translate-x-1 transition-transform"
            aria-hidden="true"
          />

        </Link>{company?.slug && (
          <Link
            to={`/companies/${company.slug}`}
            className="inline-flex items-center justify-center gap-2 border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold rounded-xl px-5 py-3 transition-colors"
          >

            View Company Profile

            <ArrowRight
              size={18}
              aria-hidden="true"
            />

          </Link>
        )}


        {/* Company Information Notice */}
        <div className="flex items-start gap-2.5 mt-5">

          <Info
            size={16}
            className="text-slate-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />

          <p className="text-xs text-slate-500 leading-relaxed">
            Company information is provided for
            demonstration purposes and does not
            represent verified employer information.
          </p>

        </div>

      </div>

    </section>
  );
}

export default CompanyInfo;
