
import { useSearchParams } from "react-router-dom";

function Jobs() {
  const [searchParams] = useSearchParams();

  const keyword = searchParams.get("keyword") || "";
  const location = searchParams.get("location") || "";
  const jobType = searchParams.get("type") || "";
  const category = searchParams.get("category") || "";

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <h1 className="text-4xl font-bold text-slate-900">
        Find Jobs
      </h1>

      <div className="mt-6 p-6 bg-blue-50 rounded-xl border border-blue-100 space-y-3">

        <h2 className="text-xl font-semibold text-blue-600">
          Search Parameters
        </h2>

        <p>
          <strong>Keyword:</strong> {keyword || "All Jobs"}
        </p>

        <p>
          <strong>Location:</strong> {location || "All Locations"}
        </p>

        <p>
          <strong>Job Type:</strong> {jobType || "All Types"}
        </p>

        <p className="capitalize">
          <strong>Category:</strong>{" "}
          {category
            ? category.replaceAll("-", " ")
            : "All Categories"}
        </p>

      </div>

    </main>
  );
}

export default Jobs;
