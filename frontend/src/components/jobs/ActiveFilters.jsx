
import {
  X,
  ListFilter,
  RotateCcw,
} from "lucide-react";

import { jobFilters } from "../../data/jobFilters";

function ActiveFilters({
  keyword,
  location,
  filters,
  onRemove,
  onReset,
}) {
  const activeFilters = [];

  // Search keyword chip
  if (keyword.trim()) {
    activeFilters.push({
      key: "keyword",
      value: keyword,
      label: `Keyword: ${keyword}`,
    });
  }

  // Search location chip
  if (location.trim()) {
    activeFilters.push({
      key: "location",
      value: location,
      label: `Location: ${location}`,
    });
  }

  // Sidebar filter chips
  jobFilters.forEach((group) => {

    const selectedValues = filters[group.id] || [];

    selectedValues.forEach((value) => {

      const option = group.options.find(
        (item) => item.value === value
      );

      activeFilters.push({
        key: group.id,
        value,
        label: option?.label || value,
      });
    });
  });

  // Hide when no filters are selected
  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-5 mb-6">

      {/* Active Filters Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">

        <div className="flex items-center gap-2">

          <ListFilter
            size={20}
            className="text-blue-600"
          />

          <h2 className="font-semibold text-slate-900">

            Active Filters

            <span className="ml-2 text-sm text-slate-500">
              ({activeFilters.length})
            </span>

          </h2>

        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
        >

          <RotateCcw size={15} />

          Reset All

        </button>

      </div>

      {/* Active Filter Chips */}
      <div className="flex flex-wrap gap-2">

        {activeFilters.map((filter) => (
          <button
            key={`${filter.key}-${filter.value}`}
            type="button"
            onClick={() =>
              onRemove(filter.key, filter.value)
            }
            aria-label={`Remove ${filter.label} filter`}
            className="group inline-flex items-center gap-2 max-w-full px-3 py-2 bg-blue-50 border border-blue-200 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 hover:border-blue-300 cursor-pointer transition-colors"
          >

            <span className="break-all">
              {filter.label}
            </span>

            <X
              size={15}
              className="shrink-0 group-hover:text-red-500 transition-colors"
            />

          </button>
        ))}

      </div>

    </section>
  );
}

export default ActiveFilters;
