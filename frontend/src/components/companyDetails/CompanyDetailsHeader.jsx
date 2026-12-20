import {
  Building2,
  MapPin,
  Users,
  CalendarDays,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";
import CompanyShareButton from "./CompanyShareButton";
import CompanyBanner from "./CompanyBanner";
import CompanyStat from "./CompanyStat";
import {
  scrollToSection,
} from "../../utils/scrollToSection";

function CompanyDetailsHeader({ company }) {

  const employeeCount =
    company.size
      ?.replace(/\s*employees\s*$/i, "")
      .trim() || "Not specified";

  const stats = [
    {
      id: 1,
      icon: Users,
      label: "Employees",
      value: employeeCount,
    },
    {
      id: 2,
      icon: CalendarDays,
      label: "Founded",
      value: company.founded,
    },
    {
      id: 3,
      icon: BriefcaseBusiness,
      label:
        company.jobCount === 1
          ? "Job Opening"
          : "Job Openings",
      value: company.jobCount,
    },
  ];

  function handleExploreJobs() {
  scrollToSection("company-jobs");
}

  return (
    <section
      aria-labelledby="company-profile-title"
      className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm overflow-hidden"
    >

      {/* Company Banner */}
      <CompanyBanner />

      {/* Profile Content */}
      <div className="relative px-5 sm:px-8 lg:px-10 pb-6 sm:pb-8 lg:pb-10">

        {/* Company Logo */}
        <div
          aria-hidden="true"
          className={`relative -mt-12 sm:-mt-16 w-24 h-24 sm:w-32 sm:h-32 rounded-2xl sm:rounded-3xl border-4 border-white shadow-lg flex items-center justify-center text-4xl sm:text-5xl font-bold ${company.background || "bg-blue-100"
            } ${company.color || "text-blue-600"
            }`}
        >
          {company.initial ||
            company.name?.charAt(0) || (
              <Building2 size={42} />
            )}
        </div>

        {/* Company Information */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mt-5">

          <div className="min-w-0">

            <h1
              id="company-profile-title"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 wrap-break-word"
            >
              {company.name}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 mt-2">
              {company.industry}
            </p>

            <div className="flex items-center gap-2 text-sm sm:text-base text-slate-500 mt-3">

              <MapPin
                size={18}
                className="text-blue-600 shrink-0"
                aria-hidden="true"
              />

              <span className="wrap-break-word">
                {company.headquarters}
              </span>

            </div>

            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mt-4">

              <Building2
                size={14}
                aria-hidden="true"
              />

              Sample Company Profile

            </span>

          </div>

          {/* Explore Jobs Button */}


          {/* Company Profile Actions */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 w-full lg:w-auto shrink-0">

            <button
              type="button"
              onClick={handleExploreJobs}
              aria-controls="company-jobs"
              className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-colors cursor-pointer"
            >

              <BriefcaseBusiness
                size={20}
                aria-hidden="true"
              />

              Explore Open Jobs

              <ArrowRight
                size={18}
                aria-hidden="true"
                className="group-hover:translate-x-1 transition-transform"
              />

            </button>

            <CompanyShareButton
              key={company.slug}
              company={company}
            />

          </div>

        </div>

        {/* Company Statistics */}
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-8 pt-8 border-t border-slate-200">

          {stats.map((stat) => (
            <CompanyStat
              key={stat.id}
              icon={stat.icon}
              label={stat.label}
              value={stat.value}
            />
          ))}

        </dl>

      </div>

    </section>
  );
}

export default CompanyDetailsHeader;
