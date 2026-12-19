
import JobCard from "./JobCard";
import EmptyJobs from "./EmptyJobs";
import JobsSkeleton from "./JobsSkeleton";

function JobsList({
  jobs,
  savedJobs,
  onToggleSave,
  keyword,
  onReset,
  onSearch,
  isLoading = false,
  skeletonCount = 4,
}) {

  // State 1: Loading
  if (isLoading) {
    return (
      <JobsSkeleton count={skeletonCount} />
    );
  }

  // State 2: No matching jobs
  if (jobs.length === 0) {
    return (
      <EmptyJobs
        keyword={keyword}
        onReset={onReset}
        onSearch={onSearch}
      />
    );
  }

  // State 3: Display matching jobs
  return (
    <section
      aria-label="Job search results"
      className="min-w-0"
    >

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {jobs.map((job) => (

          <JobCard
            key={job.id}
            job={job}
            isSaved={savedJobs.includes(job.id)}
            onToggleSave={onToggleSave}
          />

        ))}

      </div>

    </section>
  );
}

export default JobsList;
