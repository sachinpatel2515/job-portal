
// import { useState, useEffect } from "react";
import useSavedJobs from "../hooks/useSavedJobs";

import { useSearchParams } from "react-router-dom";

import JobsHeader from "../components/jobs/JobsHeader";
import JobsFilter from "../components/jobs/JobsFilter";
import JobsList from "../components/jobs/JobsList";
import ActiveFilters from "../components/jobs/ActiveFilters";
import JobsToolbar from "../components/jobs/JobsToolbar";
import Pagination from "../components/jobs/Pagination";

import { jobs } from "../data/jobs";
import { filterJobs } from "../utils/filterJobs";
import {
  sortJobs,
  sortOptions,
} from "../utils/sortJobs";

function Jobs() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  // Search values
  const keyword = searchParams.get("keyword") || "";
  const location = searchParams.get("location") || "";

  // Sidebar filters
  const filters = {
    type: searchParams.getAll("type"),
    category: searchParams.getAll("category"),
    city: searchParams.getAll("city"),
    experience: searchParams.getAll("experience"),
    salary: searchParams.getAll("salary"),
  };

  // Sorting state
  const requestedSort = searchParams.get("sort");

  const sortBy = sortOptions.some(
    (option) => option.value === requestedSort
  )
    ? requestedSort
    : "newest";

  // Page size validation
  const requestedSize = Number(
    searchParams.get("size")
  );

  const pageSize = [4, 8, 12].includes(requestedSize)
    ? requestedSize
    : 4;

  // Requested page
  const requestedPage = Number(
    searchParams.get("page") || 1
  );

  // // Saved jobs
  // const [savedJobs, setSavedJobs] = useState(() => {
  //   try {
  //     const stored = localStorage.getItem("savedJobs");
  //     const parsed = JSON.parse(stored || "[]");

  //     return Array.isArray(parsed) ? parsed : [];
  //   } catch {
  //     return [];
  //   }
  // });

  // useEffect(() => {
  //   try {
  //     localStorage.setItem(
  //       "savedJobs",
  //       JSON.stringify(savedJobs)
  //     );
  //   } catch {
  //     // Browser storage may be unavailable
  //   }
  // }, [savedJobs]);

  // const toggleSaveJob = (jobId) => {
  //   setSavedJobs((previous) =>
  //     previous.includes(jobId)
  //       ? previous.filter((id) => id !== jobId)
  //       : [...previous, jobId]
  //   );
  // };
  const {
    savedJobs,
    toggleSaveJob,
  } = useSavedJobs();




  // Update search header
  const updateSearchParam = (key, value) => {
    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous);

        if (value !== "") {
          params.set(key, value);
        } else {
          params.delete(key);
        }

        // Reset pagination
        params.delete("page");

        return params;
      },
      { replace: true }
    );
  };


  // Toggle sidebar filters
  const handleFilterChange = (key, value) => {
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      const currentValues = params.getAll(key);

      const updatedValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      params.delete(key);

      updatedValues.forEach((item) => {
        params.append(key, item);
      });

      params.delete("page");

      return params;
    });
  };

  // Clear sidebar filters
  const clearFilters = () => {
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      Object.keys(filters).forEach((key) => {
        params.delete(key);
      });

      params.delete("page");

      return params;
    });
  };

  // Remove individual active filter
  const removeFilter = (key, value) => {
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      const remainingValues = params
        .getAll(key)
        .filter((item) => item !== value);

      params.delete(key);

      remainingValues.forEach((item) => {
        params.append(key, item);
      });

      params.delete("page");

      return params;
    });
  };

  // Reset all search settings
  const resetAllFilters = () => {
    setSearchParams({});
  };

  // Search using a suggested keyword
  const handleSuggestedSearch = (value) => {
    setSearchParams((previous) => {
      const params = new URLSearchParams();

      params.set("keyword", value);

      // Preserve sorting preference
      const currentSort = previous.get("sort");

      if (currentSort) {
        params.set("sort", currentSort);
      }

      // Preserve jobs per page preference
      const currentSize = previous.get("size");

      if (currentSize) {
        params.set("size", currentSize);
      }

      return params;
    });
  };

  // const handleSearch = (event) => {
  //   event.preventDefault();
  // };


  const handleSearch = (event) => {
    event.preventDefault();

    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      params.delete("page");

      return params;
    });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.getElementById("job-results")?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  };


  // Change sorting
  const handleSortChange = (value) => {
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      if (value === "newest") {
        params.delete("sort");
      } else {
        params.set("sort", value);
      }

      params.delete("page");

      return params;
    });
  };

  // Change results per page
  const handlePageSizeChange = (value) => {
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      if (value === 4) {
        params.delete("size");
      } else {
        params.set("size", String(value));
      }

      params.delete("page");

      return params;
    });
  };

  // Step 1: Filter jobs
  const filteredJobs = filterJobs(jobs, {
    keyword,
    location,
    ...filters,
  });

  // Step 2: Sort filtered jobs
  const sortedJobs = sortJobs(
    filteredJobs,
    sortBy
  );

  // Step 3: Calculate pagination
  const totalJobs = sortedJobs.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalJobs / pageSize)
  );

  const currentPage =
    Number.isInteger(requestedPage) &&
      requestedPage > 0
      ? Math.min(requestedPage, totalPages)
      : 1;

  const startIndex =
    (currentPage - 1) * pageSize;

  const endIndex = startIndex + pageSize;

  // Step 4: Get jobs for current page
  const paginatedJobs = sortedJobs.slice(
    startIndex,
    endIndex
  );

  // Navigate between pages
  const handlePageChange = (page) => {

    if (page < 1 || page > totalPages) {
      return;
    }

    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      if (page === 1) {
        params.delete("page");
      } else {
        params.set("page", String(page));
      }

      return params;
    });

    // Scroll back to job results
    const resultsSection =
      document.getElementById("job-results");

    resultsSection?.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <main className="bg-slate-50 min-h-screen">

      {/* Search Header */}
      <JobsHeader
        keyword={keyword}
        location={location}
        onKeywordChange={(value) =>
          updateSearchParam("keyword", value)
        }
        onLocationChange={(value) =>
          updateSearchParam("location", value)
        }
        onSearch={handleSearch}
      />

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Filter Sidebar */}
          <div className="lg:col-span-3 min-w-0">

            <JobsFilter
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearFilters}
            />

          </div>

          {/* Results Section */}
          <div
            id="job-results"
            className="lg:col-span-9 min-w-0 scroll-mt-24"
          >

            {/* Active Filters */}
            <ActiveFilters
              keyword={keyword}
              location={location}
              filters={filters}
              onRemove={removeFilter}
              onReset={resetAllFilters}
            />

            {/* Results Toolbar */}
            <JobsToolbar
              totalJobs={totalJobs}
              sortBy={sortBy}
              pageSize={pageSize}
              onSortChange={handleSortChange}
              onPageSizeChange={handlePageSizeChange}
            />

            {/* Paginated Job Cards */}
            <JobsList
              jobs={paginatedJobs}
              savedJobs={savedJobs}
              onToggleSave={toggleSaveJob}
              keyword={keyword}
              onReset={resetAllFilters}
              onSearch={handleSuggestedSearch}
              isLoading={false}
              skeletonCount={pageSize}
            />

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalJobs={totalJobs}
              pageSize={pageSize}
              onPageChange={handlePageChange}
            />

          </div>

        </div>

      </div>

    </main>
  );
}
export default Jobs;