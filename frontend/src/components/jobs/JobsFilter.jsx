
import { useState } from "react";
import {
  SlidersHorizontal,
  RotateCcw,
  ChevronDown,
} from "lucide-react";

import FilterGroup from "./FilterGroup";
import { jobFilters } from "../../data/jobFilters";

function JobsFilter({
  filters,
  onFilterChange,
  onClearFilters,
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const activeCount = Object.values(filters).reduce(
    (total, values) => total + values.length,
    0
  );

  return (
    <aside className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

      {/* Mobile Filter Toggle */}
      <button
        type="button"
        onClick={() =>
          setIsMobileOpen((previous) => !previous)
        }
        aria-expanded={isMobileOpen}
        className="lg:hidden flex items-center justify-between gap-3 w-full p-5 cursor-pointer"
      >

        <div className="flex items-center gap-3">

          <SlidersHorizontal
            size={22}
            className="text-blue-600"
          />

          <span className="font-bold text-slate-900">
            Filters
          </span>

          {activeCount > 0 && (
            <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">

              {activeCount}

            </span>
          )}

        </div>

        <ChevronDown
          size={20}
          className={`text-slate-500 transition-transform ${
            isMobileOpen ? "rotate-180" : ""
          }`}
        />

      </button>

      {/* Filter Content */}
      <div
        className={`${
          isMobileOpen ? "block" : "hidden"
        } lg:block p-5 lg:p-6`}
      >

        {/* Sidebar Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

          <div className="flex items-center gap-2">

            <SlidersHorizontal
              size={22}
              className="text-blue-600"
            />

            <h2 className="text-xl font-bold text-slate-900">
              Filters
            </h2>

          </div>

          <button
            type="button"
            onClick={onClearFilters}
            disabled={activeCount === 0}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >

            <RotateCcw size={14} />

            Clear All

          </button>

        </div>

        {/* Active Filter Counter */}
        {activeCount > 0 && (
          <div className="mb-5 px-3 py-2 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-600">

            {activeCount} active{" "}
            {activeCount === 1 ? "filter" : "filters"}

          </div>
        )}

        {/* Dynamic Filter Groups */}
        {jobFilters.map((group, index) => (
          <FilterGroup
            key={group.id}
            title={group.title}
            options={group.options}
            selectedValues={filters[group.id] || []}
            onChange={(value) =>
              onFilterChange(group.id, value)
            }
            defaultOpen={index < 2}
          />
        ))}

        {/* Mobile Done Button */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden w-full mt-4 px-5 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
        >

          Done

        </button>

      </div>

    </aside>
  );
}

export default JobsFilter;
