
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function Pagination({
  currentPage,
  totalPages,
  totalJobs,
  pageSize,
  onPageChange,
  itemLabel = "jobs",
}) {

  if (totalJobs === 0) {
    return null;
  }

  const startIndex =
    (currentPage - 1) * pageSize + 1;

  const endIndex = Math.min(
    currentPage * pageSize,
    totalJobs
  );

  // Generate visible page numbers
  const getPageNumbers = () => {

    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    if (currentPage <= 4) {
      return [
        1, 2, 3, 4, 5,
        "right-dots",
        totalPages,
      ];
    }

    if (currentPage >= totalPages - 3) {
      return [
        1,
        "left-dots",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "left-dots",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "right-dots",
      totalPages,
    ];
  };

  return (
    <div className="flex flex-col xl:flex-row items-center justify-between gap-5 bg-white border border-slate-200 rounded-2xl p-5 mt-8">

      {/* Results Information */}
      <p className="text-sm text-slate-500 text-center">

        Showing{" "}

        <span className="font-semibold text-slate-900">
          {startIndex}-{endIndex}
        </span>

        {" "}of{" "}

        <span className="font-semibold text-slate-900">
          {totalJobs}
        </span>

        {" "} {itemLabel}

      </p>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <nav
          aria-label={`${itemLabel} pagination`}
          className="flex flex-wrap items-center justify-center gap-2"
        >

          {/* Previous Button */}
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() =>
              onPageChange(currentPage - 1)
            }
            aria-label="Previous page"
            className="w-10 h-10 flex items-center justify-center border border-slate-200 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >

            <ChevronLeft size={20} />

          </button>

          {/* Page Numbers */}
          {getPageNumbers().map((page) =>

            typeof page === "string" ? (

              <span
                key={page}
                className="px-1 text-slate-400"
              >
                ...
              </span>

            ) : (

              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-label={`Page ${page}`}
                aria-current={
                  currentPage === page
                    ? "page"
                    : undefined
                }
                className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >

                {page}

              </button>

            )
          )}

          {/* Next Button */}
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() =>
              onPageChange(currentPage + 1)
            }
            aria-label="Next page"
            className="w-10 h-10 flex items-center justify-center border border-slate-200 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >

            <ChevronRight size={20} />

          </button>

        </nav>
      )}

    </div>
  );
}

export default Pagination;