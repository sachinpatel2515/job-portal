
import { useSearchParams } from "react-router-dom";

import CompaniesHeader from "../components/companies/CompaniesHeader";
import CompaniesToolbar from "../components/companies/CompaniesToolbar";
import CompaniesList from "../components/companies/CompaniesList";
import CompaniesFilter from "../components/companies/CompaniesFilter";
import ActiveCompanyFilters from "../components/companies/ActiveCompanyFilters";
import Pagination from "../components/jobs/Pagination";

import { sortCompanies, companySortOptions, } from "../utils/sortCompanies";

import { companies } from "../data/companies";
import { filterCompanies } from "../utils/filterCompanies";

const filterKeys = [
  "industry",
  "city",
  "size",
];

function Companies() {

  const [searchParams, setSearchParams] =
    useSearchParams();
  const isLoading = false;

  // Read search values directly from URL
  const keyword =
    searchParams.get("keyword") || "";

  const location =
    searchParams.get("location") || "";

  // Read sidebar filters
  const filters = {
    industry: searchParams.getAll("industry"),
    city: searchParams.getAll("city"),
    size: searchParams.getAll("size"),
  };





  // Read sorting option
  const requestedSort =
    searchParams.get("sort") || "name-asc";

  const sortBy = companySortOptions.some(
    (option) => option.value === requestedSort
  )
    ? requestedSort
    : "name-asc";

  // Read companies per page
  const requestedSize = Number(
    searchParams.get("pageSize") || 4
  );

  const pageSize = [4, 8, 12].includes(
    requestedSize
  )
    ? requestedSize
    : 4;

  // Read current page
  const requestedPage = Number(
    searchParams.get("page") || 1
  );









  // Update search input parameters
  const updateSearchParam = (key, value) => {

    setSearchParams((previous) => {

      const params = new URLSearchParams(previous);

      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      params.delete("page");

      return params;

    }, { replace: true });

  };

  // Scroll to company results
  const scrollToResults = () => {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document
      .getElementById("company-results")
      ?.scrollIntoView({
        behavior: reducedMotion
          ? "instant"
          : "smooth",
        block: "start",
      });

  };

  // Handle search form submission
  const handleSearch = (event) => {

    event.preventDefault();

    setSearchParams((previous) => {

      const params = new URLSearchParams(previous);

      ["keyword", "location"].forEach((key) => {

        const value = params.get(key)?.trim();

        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }

      });

      params.delete("page");

      return params;

    }, { replace: true });

    scrollToResults();

  };

  // Handle checkbox selection
  const handleFilterChange = (group, value) => {

    if (!filterKeys.includes(group)) return;

    setSearchParams((previous) => {

      const params = new URLSearchParams(previous);

      const selectedValues = params.getAll(group);

      const updatedValues = selectedValues.includes(value)
        ? selectedValues.filter(
          (item) => item !== value
        )
        : [...selectedValues, value];

      params.delete(group);

      updatedValues.forEach((item) => {
        params.append(group, item);
      });

      params.delete("page");

      return params;

    });

  };

  // Clear only sidebar filters
  const handleClearFilters = () => {

    setSearchParams((previous) => {

      const params = new URLSearchParams(previous);

      filterKeys.forEach((key) => {
        params.delete(key);
      });

      params.delete("page");

      return params;

    });

  };

  // Remove an individual active filter
  const handleRemoveFilter = (key, value) => {

    setSearchParams((previous) => {

      const params = new URLSearchParams(previous);

      if (key === "keyword" || key === "location") {

        params.delete(key);

      } else if (filterKeys.includes(key)) {

        const remainingValues = params
          .getAll(key)
          .filter((item) => item !== value);

        params.delete(key);

        remainingValues.forEach((item) => {
          params.append(key, item);
        });

      }

      params.delete("page");

      return params;

    });

  };

  // Reset all search values and filters
  const handleResetAll = () => {

    setSearchParams({});

  };




  // Handle sorting
  const handleSortChange = (value) => {

    if (
      !companySortOptions.some(
        (option) => option.value === value
      )
    ) {
      return;
    }

    setSearchParams((previous) => {

      const params = new URLSearchParams(previous);

      if (value === "name-asc") {
        params.delete("sort");
      } else {
        params.set("sort", value);
      }

      // Reset to first page
      params.delete("page");

      return params;

    });

  };

  // Handle page size
  const handlePageSizeChange = (value) => {

    if (![4, 8, 12].includes(value)) return;

    setSearchParams((previous) => {

      const params = new URLSearchParams(previous);

      if (value === 4) {
        params.delete("pageSize");
      } else {
        params.set("pageSize", String(value));
      }

      // Reset to first page
      params.delete("page");

      return params;

    });

  };

  // Handle page navigation
  const handlePageChange = (page) => {

    if (
      !Number.isInteger(page) ||
      page < 1 ||
      page > totalPages ||
      page === currentPage
    ) {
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

    scrollToResults();

  };



  // Handle suggested company searches
  const handleSuggestedSearch = (value) => {

    setSearchParams((previous) => {

      const params = new URLSearchParams();

      // Apply suggested keyword
      params.set("keyword", value);

      // Preserve sorting preference
      const sort = previous.get("sort");

      if (sort) {
        params.set("sort", sort);
      }

      // Preserve page-size preference
      const pageSize = previous.get("pageSize");

      if (pageSize) {
        params.set("pageSize", pageSize);
      }

      return params;

    });

    scrollToResults();

  };



  // Apply company filtering
  const filteredCompanies = filterCompanies(
    companies,
    {
      keyword,
      location,
      ...filters,
    }
  );



  // Sort filtered companies
  const sortedCompanies = sortCompanies(
    filteredCompanies,
    sortBy
  );

  // Calculate total results
  const totalCompanies = sortedCompanies.length;

  // Calculate total pages
  const totalPages = Math.max(
    1,
    Math.ceil(totalCompanies / pageSize)
  );

  // Validate and clamp current page
  const currentPage = Math.min(
    Number.isInteger(requestedPage) &&
      requestedPage > 0
      ? requestedPage
      : 1,
    totalPages
  );

  // Calculate array indexes
  const startIndex =
    (currentPage - 1) * pageSize;

  const endIndex =
    startIndex + pageSize;

  // Get companies for current page
  const paginatedCompanies =
    sortedCompanies.slice(
      startIndex,
      endIndex
    );





  return (
    <main className="min-h-screen bg-slate-50">

      {/* Companies Page Header */}
      <CompaniesHeader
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

      {/* Companies Listing Section */}
      <section
        id="company-results"
        aria-labelledby="companies-listing-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 scroll-mt-24"
      >

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* Filter Sidebar */}
          <div className="lg:col-span-3 min-w-0">

            <CompaniesFilter
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />

          </div>

          {/* Company Results */}
          <div className="lg:col-span-9 min-w-0">

            {/* Active Filter Chips */}
            <ActiveCompanyFilters
              keyword={keyword}
              location={location}
              filters={filters}
              onRemove={handleRemoveFilter}
              onReset={handleResetAll}
            />


            {/* Dynamic Results Count and Sorting */}

            <CompaniesToolbar
              totalCompanies={totalCompanies}
              sortBy={sortBy}
              pageSize={pageSize}
              onSortChange={handleSortChange}
              onPageSizeChange={handlePageSizeChange}
              isLoading={isLoading}
            />


            {/* Paginated Company Cards */}
            <CompaniesList
              companies={paginatedCompanies}
              isLoading={isLoading}
              skeletonCount={pageSize}
              keyword={keyword}
              onReset={handleResetAll}
              onSearch={handleSuggestedSearch}
            />

            {/* Company Pagination */}

            {!isLoading && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalJobs={totalCompanies}
                pageSize={pageSize}
                onPageChange={handlePageChange}
                itemLabel="companies"
              />
            )}


            {/* Sample Data Notice */}
            <p className="text-center text-xs sm:text-sm text-slate-500 mt-8">

              You are viewing demonstration company
              listings. Company information and job
              opportunities are illustrative.

            </p>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Companies;
