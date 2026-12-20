
import { Link } from "react-router-dom";

import {
  House,
  Search,
  ArrowRight,
} from "lucide-react";

function ErrorActions() {
  return (
    <div className="mx-auto mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">

      {/* Back to Home */}

      <Link
        to="/"
        className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700"
      >

        <House
          size={20}
          aria-hidden="true"
          className="shrink-0"
        />

        Back to Home

        <ArrowRight
          size={18}
          aria-hidden="true"
          className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
        />

      </Link>

      {/* Explore Jobs */}

      <Link
        to="/jobs"
        className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
      >

        <Search
          size={20}
          aria-hidden="true"
          className="shrink-0"
        />

        Explore Jobs

      </Link>

    </div>
  );
}

export default ErrorActions;
