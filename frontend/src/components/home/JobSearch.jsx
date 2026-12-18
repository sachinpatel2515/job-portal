
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";

function JobSearch() {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");

  const popularSearches = [
    "Java Developer",
    "React Developer",
    "Internship",
    "Python Developer",
    "Full Stack Developer",
  ];

  // Handle job search
  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("keyword", keyword.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    if (jobType) {
      params.set("type", jobType);
    }

    const query = params.toString();

    navigate(query ? `/jobs?${query}` : "/jobs");
  };

  return (
    <section className="bg-white py-12 md:py-16">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-8">

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Find Your Next{" "}
            <span className="text-blue-600">
              Opportunity
            </span>
          </h2>

          <p className="text-slate-500 mt-3">
            Search for jobs that match your skills
            and interests.
          </p>

        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-lg"
        >

          {/* Keyword Input */}
          <div className="lg:col-span-4">
            <label
              htmlFor="keyword"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Job Title or Keyword
            </label>

            <div className="flex items-center gap-3 border border-slate-200 rounded-lg px-4 py-3 focus-within:border-blue-500">

              <Search
                size={20}
                className="text-slate-400 shrink-0"
              />

              <input
                id="keyword"
                type="text"
                value={keyword}
                onChange={(e) =>
                  setKeyword(e.target.value)
                }
                placeholder="e.g. Java Developer"
                className="w-full min-w-0 outline-none bg-transparent text-slate-700"
              />

            </div>
          </div>

          {/* Location Input */}
          <div className="lg:col-span-3">
            <label
              htmlFor="location"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Location
            </label>

            <div className="flex items-center gap-3 border border-slate-200 rounded-lg px-4 py-3 focus-within:border-blue-500">

              <MapPin
                size={20}
                className="text-slate-400 shrink-0"
              />

              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) =>
                  setLocation(e.target.value)
                }
                placeholder="City or Remote"
                className="w-full min-w-0 outline-none bg-transparent text-slate-700"
              />

            </div>
          </div>

          {/* Job Type */}
          <div className="lg:col-span-3">
            <label
              htmlFor="jobType"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Job Type
            </label>

            <div className="flex items-center gap-3 border border-slate-200 rounded-lg px-4 py-3 focus-within:border-blue-500">

              <BriefcaseBusiness
                size={20}
                className="text-slate-400 shrink-0"
              />

              <select
                id="jobType"
                value={jobType}
                onChange={(e) =>
                  setJobType(e.target.value)
                }
                className="w-full min-w-0 outline-none bg-transparent text-slate-700 cursor-pointer"
              >
                <option value="">All Job Types</option>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>

            </div>
          </div>

          {/* Search Button */}
          <div className="lg:col-span-2 flex items-end">

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <Search size={20} />
              Search Jobs
            </button>

          </div>

        </form>

        {/* Popular Searches */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">

          <span className="text-sm font-medium text-slate-600">
            Popular Searches:
          </span>

          {popularSearches.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setKeyword(item)}
              className="px-4 py-2 text-sm text-slate-600 bg-slate-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer"
            >
              {item}
            </button>
          ))}

        </div>

      </div>

    </section>
  );
}

export default JobSearch;
