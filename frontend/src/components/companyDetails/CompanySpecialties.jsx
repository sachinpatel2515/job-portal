
import {
  Layers,
  CircleCheck,
} from "lucide-react";

import CompanySection from "./CompanySection";

function CompanySpecialties({ company }) {
  const specialties = company.specialties || [];

  return (
    <CompanySection
      title="Company Specialties"
      icon={Layers}
    >

      <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-5">

        Explore the core areas of expertise at{" "}
        <span className="font-semibold text-slate-700">
          {company.name}.
        </span>

      </p>

      {specialties.length > 0 ? (

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

          {specialties.map((specialty, index) => (
            <li
              key={`${specialty}-${index}`}
              className="group flex items-center gap-3 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-xl p-4 transition-colors duration-300 min-w-0"
            >

              <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">

                <CircleCheck
                  size={20}
                  aria-hidden="true"
                />

              </div>

              <span className="text-sm sm:text-base font-medium text-slate-700 group-hover:text-blue-700 wrap-break-word min-w-0">

                {specialty}

              </span>

            </li>
          ))}

        </ul>

      ) : (

        <p className="text-sm text-slate-500">
          Company specialties are not available.
        </p>

      )}

    </CompanySection>
  );
}

export default CompanySpecialties;
