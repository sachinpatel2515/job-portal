
import {
  Users,
  Lightbulb,
  GraduationCap,
  HeartHandshake,
  Target,
  Sparkles,
} from "lucide-react";

import CompanySection from "./CompanySection";

const cultureIcons = [
  Users,
  Lightbulb,
  GraduationCap,
  HeartHandshake,
  Target,
  Sparkles,
];

function CompanyCulture({ company }) {
  const culture = Array.isArray(company.culture)
    ? company.culture
    : typeof company.culture === "string" && company.culture.trim()
      ? [company.culture]
      : [];

  return (
    <CompanySection
      title="Company Culture"
      icon={Users}
    >

      <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-6">

        Discover the work environment, values and
        culture at{" "}

        <span className="font-semibold text-slate-700">
          {company.name}.
        </span>

      </p>

      {culture.length > 0 ? (

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {culture.map((item, index) => {
            const Icon =
              cultureIcons[index % cultureIcons.length];

            return (
              <li
                key={`${item}-${index}`}
                className="group bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-xl p-5 min-w-0 transition-all duration-300 hover:shadow-sm"
              >

                {/* Culture Icon */}
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">

                  <Icon
                    size={24}
                    aria-hidden="true"
                  />

                </div>

                {/* Culture Information */}
                <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed mt-4 wrap-break-word">

                  {item}

                </p>

              </li>
            );
          })}

        </ul>

      ) : (

        <p className="text-sm text-slate-500">
          Company culture information is not available.
        </p>

      )}

    </CompanySection>
  );
}

export default CompanyCulture;
