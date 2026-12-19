
import {
  SearchX,
  RotateCcw,
  CircleCheck,
  Search,
} from "lucide-react";

const suggestions = [
  "Check your spelling for typing mistakes.",
  "Try using shorter or more general keywords.",
  "Search in a different location.",
  "Remove some of your selected filters.",
];

const popularSearches = [
  "Java",
  "React",
  "Python",
  "Internship",
  "Remote",
];

function EmptyJobs({
  keyword = "",
  onReset,
  onSearch,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl px-5 sm:px-8 py-12 md:py-16 text-center">

      {/* Empty State Icon */}
      <div className="relative w-24 h-24 mx-auto mb-7">

        <div className="absolute inset-0 bg-blue-100 rounded-full blur-xl opacity-60" />

        <div className="relative w-full h-full flex items-center justify-center bg-blue-50 text-blue-600 rounded-full">

          <SearchX size={44} />

        </div>

      </div>

      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">

        No Jobs Found

      </h2>

      {/* Description */}
      <p className="max-w-lg mx-auto mt-4 text-slate-500 leading-relaxed wrap-break-word">

        {keyword.trim() ? (
          <>
            We couldn't find any jobs matching{" "}

            <span className="font-semibold text-slate-700">
              "{keyword.trim()}"
            </span>
            . Try adjusting your search or removing
            some filters.
          </>
        ) : (
          <>
            No jobs match your current search preferences.
            Try changing your location or selected filters.
          </>
        )}

      </p>

      {/* Search Suggestions */}
      <div className="max-w-md mx-auto mt-8 p-5 sm:p-6 bg-slate-50 border border-slate-100 rounded-xl text-left">

        <h3 className="font-semibold text-slate-900 mb-4">

          Search Suggestions

        </h3>

        <ul className="space-y-3">

          {suggestions.map((suggestion) => (

            <li
              key={suggestion}
              className="flex items-start gap-3 text-sm text-slate-600"
            >

              <CircleCheck
                size={18}
                className="text-green-500 shrink-0 mt-0.5"
              />

              <span>{suggestion}</span>

            </li>

          ))}

        </ul>

      </div>

      {/* Reset Button */}
      <button
        type="button"
        onClick={onReset}
        className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      >

        <RotateCcw size={18} />

        Clear All Filters

      </button>

      {/* Popular Searches */}
      <div className="mt-9">

        <p className="text-sm font-medium text-slate-500 mb-4">

          Try popular searches

        </p>

        <div className="flex flex-wrap items-center justify-center gap-2">

          {popularSearches.map((search) => (

            <button
              key={search}
              type="button"
              onClick={() => onSearch(search)}
              className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 bg-white text-sm text-slate-600 rounded-full hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
            >

              <Search size={14} />

              {search}

            </button>

          ))}

        </div>

      </div>

    </div>
  );
}

export default EmptyJobs;
