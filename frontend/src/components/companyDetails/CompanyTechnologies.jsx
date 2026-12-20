
import {
  CodeXml,
  Database,
  Globe,
  Cloud,
  GitBranch,
  Terminal,
  Layers,
} from "lucide-react";

import CompanySection from "./CompanySection";

function getTechnologyIcon(technology) {
  const name = technology.toLowerCase().trim();

  if (
    /mysql|mongodb|postgresql|redis|database|sql/.test(name)
  ) {
    return Database;
  }

  if (
    /aws|azure|cloud|docker|kubernetes/.test(name)
  ) {
    return Cloud;
  }

  if (/git|github|gitlab/.test(name)) {
    return GitBranch;
  }

  if (
    /react|html|css|tailwind|angular|vue/.test(name)
  ) {
    return Globe;
  }

  if (
    /java|python|javascript|typescript|node|spring/.test(name)
  ) {
    return CodeXml;
  }

  if (/linux|bash|terminal/.test(name)) {
    return Terminal;
  }

  return Layers;
}

function CompanyTechnologies({ company }) {
  const technologyData =
    company.technologies ?? company.techStack ?? [];

  const technologies = Array.isArray(technologyData)
    ? [...new Set(
        technologyData
          .filter((item) => typeof item === "string")
          .map((item) => item.trim())
          .filter(Boolean)
      )]
    : [];

  return (
    <CompanySection
      title="Technology Stack"
      icon={CodeXml}
    >

      <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-6">

        Explore the technologies, frameworks and
        tools associated with{" "}

        <span className="font-semibold text-slate-700">
          {company.name}.
        </span>

      </p>

      {technologies.length > 0 ? (

        <ul className="flex flex-wrap gap-3">

          {technologies.map((technology) => {
            const Icon =
              getTechnologyIcon(technology);

            return (
              <li
                key={technology}
                className="group inline-flex items-center gap-2.5 bg-blue-50 hover:bg-blue-100 border border-blue-100 hover:border-blue-200 text-blue-700 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 max-w-full"
              >

                <Icon
                  size={19}
                  aria-hidden="true"
                  className="shrink-0 group-hover:scale-110 transition-transform"
                />

                <span className="wrap-break-word min-w-0">
                  {technology}
                </span>

              </li>
            );
          })}

        </ul>

      ) : (

        <p className="text-sm text-slate-500">
          Technology stack information is not available.
        </p>

      )}

    </CompanySection>
  );
}

export default CompanyTechnologies;
