
import {
  Gift,
  CircleCheck,
} from "lucide-react";

import CompanySection from "./CompanySection";

function CompanyBenefits({ company }) {
  const benefits = Array.isArray(company.benefits)
    ? company.benefits
    : [];

  return (
    <CompanySection
      title="Employee Benefits & Perks"
      icon={Gift}
    >

      <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-6">

        Explore the illustrative employee benefits
        and workplace perks at{" "}

        <span className="font-semibold text-slate-700">
          {company.name}.
        </span>

      </p>

      {benefits.length > 0 ? (

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

          {benefits.map((benefit, index) => (
            <li
              key={`${benefit}-${index}`}
              className="group flex items-center gap-3 bg-green-50 hover:bg-green-100 border border-green-100 hover:border-green-200 rounded-xl p-4 min-w-0 transition-colors duration-300"
            >

              {/* Benefit Icon */}
              <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center shrink-0">

                <CircleCheck
                  size={21}
                  aria-hidden="true"
                />

              </div>

              {/* Benefit Name */}
              <span className="text-sm sm:text-base font-medium text-slate-700 wrap-break-word min-w-0">

                {benefit}

              </span>

            </li>
          ))}

        </ul>

      ) : (

        <p className="text-sm text-slate-500">
          Employee benefits are not available.
        </p>

      )}

    </CompanySection>
  );
}

export default CompanyBenefits;
