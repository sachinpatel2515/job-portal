
import { useState } from "react";

import {
  SlidersHorizontal,
  RotateCcw,
  ChevronDown,
} from "lucide-react";

import FilterGroup from "../jobs/FilterGroup";

import {
  companyFilters,
} from "../../data/companyFilters";

function CompaniesFilter({
  filters,
  onFilterChange,
  onClearFilters,
}) {
  const [isMobileOpen, setIsMobileOpen] =
    useState(false);

  // Calculate total selected filters
  const activeCount = Object.values(filters)
    .reduce(
      (total, values) => total + values.length,
      0
    );

  return (
    <aside
      aria-label="Company filters"
      className="bg-white border border-slate-200 rounded-2xl shadow-sm min-w-0"
    >

      {/* Mobile Filter Toggle */}
      <button
        type="button"
        aria-expanded={isMobileOpen}
        aria-controls="company-filter-content"
        onClick={() =>
          setIsMobileOpen((previous) => !previous)
        }
        className="lg:hidden w-full flex items-center justify-between gap-3 p-5 text-slate-900 font-semibold cursor-pointer"
      >

        <span className="flex items-center gap-3">

          <SlidersHorizontal
            size={21}
            aria-hidden="true"
            className="text-blue-600"
          />

          Filters

          {activeCount > 0 && (
            <span className="bg-blue-100 text-blue-700 text-xs rounded-full px-2.5 py-1">

              {activeCount}

            </span>
          )}

        </span>

        <ChevronDown
          size={20}
          aria-hidden="true"
          className={`text-slate-500 transition-transform ${
            isMobileOpen ? "rotate-180" : ""
          }`}
        />

      </button>

      {/* Filter Content */}
      <div
        id="company-filter-content"
        className={`${
          isMobileOpen ? "block" : "hidden"
        } lg:block p-5 lg:p-6`}
      >

        {/* Filter Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">

          <div className="flex items-center gap-2">

            <SlidersHorizontal
              size={21}
              aria-hidden="true"
              className="text-blue-600"
            />

            <h2 className="text-lg font-bold text-slate-900">

              Filters

            </h2>

          </div>

          <button
            type="button"
            onClick={onClearFilters}
            disabled={activeCount === 0}
            className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 disabled:text-slate-400 cursor-pointer transition-colors"
          >

            <RotateCcw
              size={14}
              aria-hidden="true"
            />

            Clear All

          </button>

        </div>

        {/* Active Filters Count */}
        <p
          role="status"
          aria-live="polite"
          className="text-xs text-slate-500 mt-3"
        >

          {activeCount}{" "}

          {activeCount === 1
            ? "active filter"
            : "active filters"}

        </p>

        {/* Dynamic Filter Groups */}
        <div className="divide-y divide-slate-200 border-t border-slate-200 mt-5">

          {companyFilters.map((group, index) => (

            <div
              key={group.id}
              className="py-5"
            >

              <FilterGroup
                title={group.title}
                options={group.options}
                selectedValues={
                  filters[group.id] || []
                }
                onChange={(value) =>
                  onFilterChange(group.id, value)
                }
                defaultOpen={index < 2}
              />

            </div>

          ))}

        </div>

        {/* Mobile Done Button */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl py-3 cursor-pointer transition-colors"
        >

          Done

        </button>

      </div>

    </aside>
  );
}

export default CompaniesFilter;
