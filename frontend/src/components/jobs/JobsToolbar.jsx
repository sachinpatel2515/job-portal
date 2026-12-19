
import {
  ArrowDownUp,
  LayoutGrid,
} from "lucide-react";

import { sortOptions } from "../../utils/sortJobs";

function JobsToolbar({
  totalJobs,
  sortBy,
  pageSize,
  onSortChange,
  onPageSizeChange,
}) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 bg-white border border-slate-200 rounded-2xl p-5 mb-6">

      {/* Results Count */}
      <div className="min-w-0">

        <h2
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="text-lg font-bold text-slate-900"
        >
          {totalJobs} {totalJobs === 1 ? "Job" : "Jobs"} Found
        </h2>

        <p className="mt-1 text-sm text-slate-500">

          Explore opportunities that match your preferences.

        </p>

      </div>

      {/* Sorting Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">

        {/* Sort By */}
        <div className="flex items-center gap-2">

          <ArrowDownUp
            size={18}
            className="text-slate-500 shrink-0"
          />

          <select
            value={sortBy}
            onChange={(event) =>
              onSortChange(event.target.value)
            }
            aria-label="Sort jobs results"
            className="w-full sm:w-auto px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 cursor-pointer"
          >

            {sortOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}

          </select>

        </div>

        {/* Jobs Per Page */}
        <div className="flex items-center gap-2">

          <LayoutGrid
            size={18}
            className="text-slate-500 shrink-0"
          />

          <select
            value={pageSize}
            onChange={(event) =>
              onPageSizeChange(Number(event.target.value))
            }
            aria-label="Number of Jobs per page"
            className="w-full sm:w-auto px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 cursor-pointer"
          >

            <option value={4}>4 per page</option>
            <option value={8}>8 per page</option>
            <option value={12}>12 per page</option>

          </select>

        </div>

      </div>

    </div>
  );
}

export default JobsToolbar;