
import { Link } from "react-router-dom";
import { ChevronRight, House } from "lucide-react";

function AboutBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm">

        <li>
          <Link
            to="/"
            className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 transition-colors"
          >
            <House size={15} aria-hidden="true" />
            Home
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight
            size={15}
            className="text-slate-400"
          />
        </li>

        <li
          aria-current="page"
          className="font-medium text-blue-600"
        >
          About Us
        </li>

      </ol>
    </nav>
  );
}

export default AboutBreadcrumb;
