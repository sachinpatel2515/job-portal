
import {
  Search,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";

function JobsHeader({
  keyword,
  location,
  onKeywordChange,
  onLocationChange,
  onSearch,
}) {
  return (
    <section className="bg-linear-to-br from-blue-50 via-white to-indigo-50 border-b border-slate-200 py-12 md:py-16">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Heading */}
        <div className="max-w-3xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-5">

            <BriefcaseBusiness size={18} />

            Explore Career Opportunities

          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">

            Find Your{" "}

            <span className="text-blue-600">
              Next Job
            </span>

          </h1>

          <p className="mt-4 text-slate-500 text-base md:text-lg leading-relaxed">

            Discover job opportunities that match
            your skills, experience, and career goals.

          </p>

        </div>

        {/* Search Form */}
        <form
          role="search"
          aria-label="Search job opportunities"
          onSubmit={onSearch}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 max-w-5xl mx-auto mt-8 bg-white border border-slate-200 rounded-2xl p-4 shadow-lg"
        >

          {/* Keyword Input */}
          <div className="relative md:col-span-5">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={keyword}
              onChange={(event) =>
                onKeywordChange(event.target.value)
              }
              placeholder="Job title, skill or company"
              aria-label="Search jobs by keyword"
              className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
            />

          </div>

          {/* Location Input */}
          <div className="relative md:col-span-4">

            <MapPin
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={location}
              onChange={(event) =>
                onLocationChange(event.target.value)
              }
              placeholder="City or location"
              aria-label="Search jobs by location"
              className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
            />

          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="md:col-span-3 flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
          >

            <Search size={20} />

            Search Jobs

          </button>

        </form>

      </div>

    </section>
  );
}

export default JobsHeader;
