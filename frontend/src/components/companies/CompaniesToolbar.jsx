
import { Building2 } from "lucide-react";

import {
  companySortOptions,
} from "../../utils/sortCompanies";

function CompaniesToolbar({
  totalCompanies = 0,
  sortBy = "name-asc",
  pageSize = 4,
  onSortChange,
  onPageSizeChange,
  isLoading = false,
}) {

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm mb-6">

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">

        {/* Heading and Results Count */}
        <div className="flex items-center gap-3 min-w-0">

          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">

            <Building2
              size={25}
              aria-hidden="true"
            />

          </div>

          <div className="min-w-0">

            <h2
              id="companies-listing-heading"
              className="text-xl sm:text-2xl font-bold text-slate-900"
            >

              Explore Companies

            </h2>


            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="text-sm text-slate-500 mt-1"
            >
              {isLoading ? (
                "Loading companies..."
              ) : (
                <>
                  <span className="font-semibold text-blue-600">
                    {totalCompanies}
                  </span>

                  {" "}

                  {totalCompanies === 1
                    ? "company found"
                    : "companies found"}
                </>
              )}
            </p>


          </div>

        </div>

        {/* Sorting and Page Size */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full xl:w-auto">

          {/* Sort Companies */}
          <div className="min-w-0">

            <label
              htmlFor="company-sort"
              className="block text-xs font-medium text-slate-500 mb-1.5"
            >

              Sort by

            </label>

            <select
              id="company-sort"
              value={sortBy}
              onChange={(event) =>
                onSortChange(event.target.value)
              }
              className="w-full min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 cursor-pointer"
            >

              {companySortOptions.map((option) => (

                <option
                  key={option.value}
                  value={option.value}
                >

                  {option.label}

                </option>

              ))}

            </select>

          </div>

          {/* Companies Per Page */}
          <div className="min-w-0">

            <label
              htmlFor="company-page-size"
              className="block text-xs font-medium text-slate-500 mb-1.5"
            >

              Companies per page

            </label>

            <select
              id="company-page-size"
              value={pageSize}
              onChange={(event) =>
                onPageSizeChange(
                  Number(event.target.value)
                )
              }
              className="w-full min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 cursor-pointer"
            >

              {[4, 8, 12].map((size) => (

                <option
                  key={size}
                  value={size}
                >

                  {size} per page

                </option>

              ))}

            </select>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CompaniesToolbar;
