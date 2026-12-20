
import {
  SearchX,
  RotateCcw,
  CircleCheck,
  Search,
} from "lucide-react";

const suggestions = [
  "Check your spelling",
  "Try broader search terms",
  "Choose a different location",
  "Remove some selected filters",
];

const popularSearches = [
  "Technology",
  "Software",
  "Design",
  "Web Development",
];

function EmptyCompanies({
  keyword = "",
  onReset,
  onSearch,
}) {
  return (
    <section
      aria-labelledby="empty-companies-heading"
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-sm text-center"
    >

      {/* Empty State Icon */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">

        <SearchX
          size={44}
          aria-hidden="true"
        />

      </div>

      {/* Heading */}
      <h3
        id="empty-companies-heading"
        className="text-2xl sm:text-3xl font-bold text-slate-900"
      >

        No Companies Found

      </h3>

      {/* Description */}
      <p className="max-w-md mx-auto text-sm sm:text-base text-slate-500 leading-relaxed mt-3 wrap-break-word">

        {keyword.trim()
          ? `We couldn't find companies matching "${keyword}" with your current filters.`
          : "We couldn't find companies matching your current search or filters."}

        {" "}Try adjusting your search.

      </p>

      {/* Search Suggestions */}
      <div className="max-w-md mx-auto bg-slate-50 border border-slate-100 rounded-xl p-5 mt-7 text-left">

        <h4 className="text-sm font-semibold text-slate-900 mb-4">

          Search Suggestions

        </h4>

        <ul className="space-y-3">

          {suggestions.map((suggestion) => (

            <li
              key={suggestion}
              className="flex items-start gap-2.5 text-sm text-slate-600"
            >

              <CircleCheck
                size={17}
                aria-hidden="true"
                className="text-blue-600 shrink-0 mt-0.5"
              />

              {suggestion}

            </li>

          ))}

        </ul>

      </div>

      {/* Reset Button */}
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl px-6 py-3 mt-7 cursor-pointer transition-colors"
      >

        <RotateCcw
          size={18}
          aria-hidden="true"
        />

        Reset All Filters

      </button>

      {/* Popular Searches */}
      <div className="border-t border-slate-200 mt-8 pt-6">

        <div className="flex items-center justify-center gap-2 mb-4">

          <Search
            size={17}
            aria-hidden="true"
            className="text-slate-500"
          />

          <h4 className="text-sm font-semibold text-slate-700">

            Try Popular Searches

          </h4>

        </div>

        <div className="flex flex-wrap justify-center gap-2">

          {popularSearches.map((search) => (

            <button
              key={search}
              type="button"
              onClick={() => onSearch(search)}
              className="bg-blue-50 hover:bg-blue-100 border border-blue-100 text-blue-600 rounded-full px-4 py-2 text-xs sm:text-sm font-medium cursor-pointer transition-colors"
            >

              {search}

            </button>

          ))}

        </div>

      </div>

    </section>
  );
}

export default EmptyCompanies;
