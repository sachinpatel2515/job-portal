
import JobCardSkeleton from "./JobCardSkeleton";

function JobsSkeleton({ count = 4 }) {
  return (
    <section
      aria-label="Loading jobs"
      aria-busy="true"
    >

      <p role="status" className="sr-only">
        Loading job opportunities. Please wait.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {Array.from({ length: count }).map((_, index) => (

          <JobCardSkeleton key={index} />

        ))}

      </div>

    </section>
  );
}

export default JobsSkeleton;
