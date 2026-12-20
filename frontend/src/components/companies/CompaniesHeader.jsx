
import {
  Building2,
  Search,
  MapPin,
  BriefcaseBusiness,
  Globe,
  ArrowRight,
} from "lucide-react";

import { companies } from "../../data/companies";
import { jobs } from "../../data/jobs";

const popularSearches = [
  "Technology",
  "Software Development",
  "Web Development",
  "Design",
];

// Calculate statistics dynamically
const totalCompanies = companies.length;

const totalJobs = jobs.length;

const totalLocations = new Set(
  companies
    .map((company) => company.headquarters)
    .filter(Boolean)
).size;

const statistics = [
  {
    id: 1,
    icon: Building2,
    value: totalCompanies,
    label: "Sample Companies",
  },
  {
    id: 2,
    icon: BriefcaseBusiness,
    value: totalJobs,
    label: "Job Listings",
  },
  {
    id: 3,
    icon: Globe,
    value: totalLocations,
    label: "Cities",
  },
];

function CompaniesHeader({
  keyword,
  location,
  onKeywordChange,
  onLocationChange,
  onSearch,
}) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50 border-b border-slate-200 py-12 sm:py-16 lg:py-20">

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none"
      />

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Content */}
        <div className="max-w-3xl mx-auto text-center">

          {/* Header Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 border border-blue-200 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold mb-5">

            <Building2
              size={17}
              aria-hidden="true"
            />

            Discover Your Next Workplace

          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">

            Explore Top{" "}

            <span className="text-blue-600">
              Companies
            </span>

          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto mt-5">

            Discover companies, explore career
            opportunities and find the right workplace
            for your future.

          </p>

        </div>

        {/* Company Search Form */}
        <form
          role="search"
          aria-label="Search companies"
          onSubmit={onSearch}
          className="max-w-5xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-lg p-3 sm:p-4 mt-8 lg:mt-10"
        >

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">

            {/* Company Keyword */}
            <div className="md:col-span-5 relative min-w-0">

              <Search
                size={21}
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />

              <input
                type="search"
                value={keyword}
                onChange={(event) =>
                  onKeywordChange(event.target.value)
                }
                placeholder="Company name or industry"
                aria-label="Search by company name or industry"
                className="w-full min-w-0 bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl pl-12 pr-4 py-4 text-sm text-slate-700 placeholder:text-slate-400 transition-colors"
              />

            </div>

            {/* Company Location */}
            <div className="md:col-span-4 relative min-w-0">

              <MapPin
                size={21}
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />

              <input
                type="search"
                value={location}
                onChange={(event) =>
                  onLocationChange(event.target.value)
                }
                placeholder="City or location"
                aria-label="Search by company location"
                className="w-full min-w-0 bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl pl-12 pr-4 py-4 text-sm text-slate-700 placeholder:text-slate-400 transition-colors"
              />

            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="md:col-span-3 group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl px-4 py-4 cursor-pointer transition-colors duration-300"
            >

              <Search
                size={19}
                aria-hidden="true"
                className="shrink-0"
              />

              Search Companies

              <ArrowRight
                size={17}
                aria-hidden="true"
                className="hidden lg:block shrink-0 group-hover:translate-x-1 transition-transform"
              />

            </button>

          </div>

        </form>

        {/* Popular Searches */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-5">

          <span className="text-xs sm:text-sm font-medium text-slate-500">

            Popular:

          </span>

          {popularSearches.map((search) => (

            <button
              key={search}
              type="button"
              onClick={() => onKeywordChange(search)}
              className="bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 text-slate-600 text-xs sm:text-sm px-3 py-1.5 rounded-full cursor-pointer transition-colors"
            >

              {search}

            </button>

          ))}

        </div>

        {/* Dynamic Company Statistics */}
        <div className="max-w-3xl mx-auto grid grid-cols-3 gap-2 sm:gap-6 border-t border-slate-200 mt-10 pt-8">

          {statistics.map((stat) => {

            const Icon = stat.icon;

            return (

              <div
                key={stat.id}
                className="flex flex-col items-center text-center min-w-0"
              >

                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-3">

                  <Icon
                    size={23}
                    aria-hidden="true"
                  />

                </div>

                <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">

                  {stat.value}

                </p>

                <p className="text-xs sm:text-sm text-slate-500 mt-1.5 wrap-break-word">

                  {stat.label}

                </p>

              </div>

            );

          })}

        </div>

        {/* Sample Data Notice */}
        <p className="text-center text-xs text-slate-500 mt-6">

          Explore our demonstration company listings.
          Company information is illustrative.

        </p>

      </div>

    </section>
  );
}

export default CompaniesHeader;
