
import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

function EmptyCompanyJobs({ companyName }) {
  return (
    <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl px-5 py-10 sm:p-12 text-center">

      <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-5">

        <BriefcaseBusiness
          size={36}
          aria-hidden="true"
        />

      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
        No Current Job Openings
      </h3>

      <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-md mx-auto mt-3">

        {companyName} does not have any job listings
        available right now. Explore other opportunities
        on JobPortal.

      </p>

      <Link
        to="/jobs"
        className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl mt-6 transition-colors"
      >

        Browse All Jobs

        <ArrowRight
          size={18}
          aria-hidden="true"
        />

      </Link>

    </div>
  );
}

export default EmptyCompanyJobs;
