
import {
  X,
  ListFilter,
  RotateCcw,
} from "lucide-react";

import {
  companyFilters,
} from "../../data/companyFilters";

function ActiveCompanyFilters({
  keyword = "",
  location = "",
  filters,
  onRemove,
  onReset,
}) {

  const activeFilters = [];

  // Keyword search chip
  if (keyword.trim()) {
    activeFilters.push({
      key: "keyword",
      value: keyword,
      label: `Keyword: ${keyword}`,
    });
  }

  // Location search chip
  if (location.trim()) {
    activeFilters.push({
      key: "location",
      value: location,
      label: `Location: ${location}`,
    });
  }

  // Sidebar filter chips
  companyFilters.forEach((group) => {

    const selectedValues = filters[group.id] || [];

    selectedValues.forEach((value) => {

      const option = group.options.find(
        (item) => item.value === value
      );

      activeFilters.push({
        key: group.id,
        value,
        label: `${group.title}: ${
          option?.label || value
        }`,
      });

    });

  });

  // Hide component when no filters are active
  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Active company filters"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm mb-6"
    >

      {/* Section Header */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">

        <div className="flex items-center gap-2">

          <ListFilter
            size={20}
            aria-hidden="true"
            className="text-blue-600"
          />

          <h2 className="text-sm sm:text-base font-bold text-slate-900">

            Active Filters

          </h2>

          <span className="bg-blue-100 text-blue-700 text-xs font-semibold rounded-full px-2.5 py-1">

            {activeFilters.length}

          </span>

        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer transition-colors"
        >

          <RotateCcw
            size={15}
            aria-hidden="true"
          />

          Reset All

        </button>

      </div>

      {/* Removable Filter Chips */}
      <div className="flex flex-wrap gap-2">

        {activeFilters.map((filter) => (

          <button
            key={`${filter.key}-${filter.value}`}
            type="button"
            onClick={() =>
              onRemove(filter.key, filter.value)
            }
            aria-label={`Remove ${filter.label}`}
            className="inline-flex items-center gap-2 max-w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-xs sm:text-sm font-medium rounded-full px-3 py-2 cursor-pointer transition-colors"
          >

            <span className="min-w-0 wrap-break-word text-left">

              {filter.label}

            </span>

            <X
              size={15}
              aria-hidden="true"
              className="shrink-0"
            />

          </button>

        ))}

      </div>

    </section>
  );
}

export default ActiveCompanyFilters;
