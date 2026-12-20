
import CompanyCard from "./CompanyCard";
import CompaniesSkeleton from "./CompaniesSkeleton";
import EmptyCompanies from "./EmptyCompanies";

function CompaniesList({
  companies = [],
  isLoading = false,
  skeletonCount = 4,
  keyword = "",
  onReset,
  onSearch,
}) {

  // State 1: Loading
  if (isLoading) {
    return (
      <CompaniesSkeleton
        count={skeletonCount}
      />
    );
  }

  // State 2: Empty results
  if (companies.length === 0) {
    return (
      <EmptyCompanies
        keyword={keyword}
        onReset={onReset}
        onSearch={onSearch}
      />
    );
  }

  // State 3: Successful results
  return (
    <section
      aria-label="Company search results"
      className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch"
    >

      {companies.map((company) => (

        <CompanyCard
          key={company.id}
          company={company}
        />

      ))}

    </section>
  );
}

export default CompaniesList;
