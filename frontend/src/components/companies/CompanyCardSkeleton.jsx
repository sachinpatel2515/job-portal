
import Skeleton from "../common/Skeleton";

function CompanyCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col h-full min-w-0 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm"
    >

      {/* Company Logo and Job Count */}
      <div className="flex items-start justify-between gap-3">

        <Skeleton className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shrink-0" />

        <Skeleton className="w-24 h-7 rounded-full" />

      </div>

      {/* Company Name */}
      <Skeleton className="w-2/3 h-7 mt-5" />

      {/* Industry */}
      <Skeleton className="w-4/5 h-4 mt-2" />

      {/* Company Description */}
      <div className="space-y-2 mt-4">

        <Skeleton className="w-full h-3" />

        <Skeleton className="w-11/12 h-3" />

        <Skeleton className="w-3/4 h-3" />

      </div>

      {/* Company Information */}
      <div className="space-y-3 mt-5">

        {[75, 85, 60].map((width) => (

          <div
            key={width}
            className="flex items-center gap-3"
          >

            <Skeleton className="w-9 h-9 rounded-lg shrink-0" />

            <Skeleton
              className="h-4"
              style={{ width: `${width}%` }}
            />

          </div>

        ))}

      </div>

      {/* Action Buttons */}
      <div className="mt-auto pt-6">

        <div className="border-t border-slate-200 pt-5 space-y-3">

          <Skeleton className="w-full h-11 rounded-xl" />

          <Skeleton className="w-full h-11 rounded-xl" />

          <Skeleton className="w-24 h-3 mx-auto" />

        </div>

      </div>

    </div>
  );
}

export default CompanyCardSkeleton;
