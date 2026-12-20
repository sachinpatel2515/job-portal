
import CompanyCardSkeleton from "./CompanyCardSkeleton";

function CompaniesSkeleton({
  count = 4,
}) {
  return (
    <section
      aria-label="Loading companies"
      aria-busy="true"
    >

      {/* Screen Reader Announcement */}
      <p
        role="status"
        className="sr-only"
      >
        Loading company listings. Please wait.
      </p>

      {/* Responsive Skeleton Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">

        {Array.from({ length: count }, (_, index) => (

          <CompanyCardSkeleton
            key={index}
          />

        ))}

      </div>

    </section>
  );
}

export default CompaniesSkeleton;
