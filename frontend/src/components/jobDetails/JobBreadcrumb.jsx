
import { Link } from "react-router-dom";
import { House, ChevronRight } from "lucide-react";

function JobBreadcrumb({ title }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-5"
    >
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">

        {/* Home */}
        <li>
          <Link
            to="/"
            className="flex items-center gap-1.5 hover:text-blue-600 transition-colors"
          >
            <House size={16} aria-hidden="true" />
            Home
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight size={15} />
        </li>

        {/* Jobs */}
        <li>
          <Link
            to="/jobs"
            className="hover:text-blue-600 transition-colors"
          >
            Jobs
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight size={15} />
        </li>

        {/* Current Page */}
        <li
          aria-current="page"
          className="font-medium text-blue-600 min-w-0 wrap-break-word"
        >
          {title}
        </li>

      </ol>
    </nav>
  );
}

export default JobBreadcrumb;
