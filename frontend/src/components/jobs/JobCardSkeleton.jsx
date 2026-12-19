
import Skeleton from "../common/Skeleton";

function JobCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6"
    >

      {/* Company Logo and Bookmark */}
      <div className="flex items-start justify-between gap-4">

        <div className="flex items-center gap-3 flex-1">

          <Skeleton className="w-12 h-12 rounded-xl shrink-0" />

          <div className="flex-1 space-y-2">

            <Skeleton className="w-28 max-w-full h-4" />

            <Skeleton className="w-20 max-w-full h-3" />

          </div>

        </div>

        <Skeleton className="w-9 h-9 rounded-lg shrink-0" />

      </div>

      {/* Job Title */}
      <div className="mt-5 space-y-2">

        <Skeleton className="w-4/5 h-5" />

        <Skeleton className="w-1/2 h-3" />

      </div>

      {/* Job Information */}
      <div className="mt-5 space-y-3">

        {Array.from({ length: 3 }).map((_, index) => (

          <div
            key={index}
            className="flex items-center gap-2"
          >

            <Skeleton className="w-4 h-4 rounded-sm" />

            <Skeleton className="w-32 max-w-full h-3" />

          </div>

        ))}

      </div>

      {/* Salary */}
      <div className="mt-5">

        <Skeleton className="w-32 max-w-full h-5" />

      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mt-5">

        <Skeleton className="w-16 h-7 rounded-full" />

        <Skeleton className="w-24 h-7 rounded-full" />

        <Skeleton className="w-20 h-7 rounded-full" />

      </div>

      {/* View Details Button */}
      <div className="mt-6 pt-5 border-t border-slate-100">

        <Skeleton className="w-full h-11 rounded-xl" />

      </div>

    </div>
  );
}

export default JobCardSkeleton;
