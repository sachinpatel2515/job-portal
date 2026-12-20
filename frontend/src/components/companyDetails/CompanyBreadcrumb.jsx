
import { Link } from "react-router-dom";
import { House, ChevronRight } from "lucide-react";

function CompanyBreadcrumb({ companyName }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6"
    >
      <ol className="flex flex-wrap items-center gap-2 text-sm">

        <li>
          <Link
            to="/"
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors"
          >
            <House size={16} aria-hidden="true" />
            Home
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight
            size={16}
            className="text-slate-400"
          />
        </li>

        <li>
          <Link
            to="/companies"
            className="text-slate-500 hover:text-blue-600 transition-colors"
          >
            Companies
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight
            size={16}
            className="text-slate-400"
          />
        </li>

        <li
          aria-current="page"
          className="font-medium text-blue-600 wrap-break-word"
        >
          {companyName}
        </li>

      </ol>
    </nav>
  );
}

export default CompanyBreadcrumb;
