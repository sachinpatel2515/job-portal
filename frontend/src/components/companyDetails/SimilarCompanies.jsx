
import { Link } from "react-router-dom";

import {
  Building2,
  ArrowRight,
} from "lucide-react";

import CompanySection from "./CompanySection";
import CompanyCard from "../companies/CompanyCard";

import {
  getSimilarCompanies,
} from "../../utils/getSimilarCompanies";

function SimilarCompanies({ company }) {
  const similarCompanies =
    getSimilarCompanies(company.slug, 4);

  if (similarCompanies.length === 0) {
    return null;
  }

  return (
    <CompanySection
      title="Similar Companies"
      icon={Building2}
    >

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

        <p className="text-sm sm:text-base text-slate-500 leading-relaxed">

          Discover companies with related industries,
          technologies and areas of expertise.

        </p>

        <Link
          to="/companies"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 shrink-0 transition-colors"
        >

          View All Companies

          <ArrowRight
            size={18}
            aria-hidden="true"
            className="group-hover:translate-x-1 transition-transform"
          />

        </Link>

      </div>

      {/* Recommended Companies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

        {similarCompanies.map((item) => (
          <CompanyCard
            key={item.id}
            company={item}
          />
        ))}

      </div>

      <p className="text-xs text-slate-500 mt-6">

        Recommendations are based on similarities
        within the sample company dataset.

      </p>

    </CompanySection>
  );
}

export default SimilarCompanies;
