
import {
  Building2,
  MapPin,
  CalendarDays,
} from "lucide-react";

import CompanySection from "./CompanySection";

function CompanyAbout({ company }) {
  return (
    <CompanySection
      title={`About ${company.name}`}
      icon={Building2}
    >

      {/* Company Description */}
      <p className="text-sm sm:text-base text-slate-600 leading-8 whitespace-pre-line wrap-break-word">

        {company.about ||
          company.description ||
          "Company information is not available."}

      </p>

      {/* Company Highlights */}
      <div className="flex flex-wrap items-center gap-3 mt-6">

        {company.industry && (
          <span className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 rounded-lg px-3 py-2 text-xs sm:text-sm">

            <Building2
              size={16}
              className="text-blue-600 shrink-0"
              aria-hidden="true"
            />

            {company.industry}

          </span>
        )}

        {company.headquarters && (
          <span className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 rounded-lg px-3 py-2 text-xs sm:text-sm">

            <MapPin
              size={16}
              className="text-blue-600 shrink-0"
              aria-hidden="true"
            />

            {company.headquarters}

          </span>
        )}

        {company.founded && (
          <span className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 rounded-lg px-3 py-2 text-xs sm:text-sm">

            <CalendarDays
              size={16}
              className="text-blue-600 shrink-0"
              aria-hidden="true"
            />

            Founded in {company.founded}

          </span>
        )}

      </div>

    </CompanySection>
  );
}

export default CompanyAbout;
