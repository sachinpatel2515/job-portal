
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  SearchX,
} from "lucide-react";

import CompanyBreadcrumb from "../components/companyDetails/CompanyBreadcrumb";
import CompanyDetailsHeader from "../components/companyDetails/CompanyDetailsHeader";
import CompanyAbout from "../components/companyDetails/CompanyAbout";
import MissionVision from "../components/companyDetails/MissionVision";
import CompanySpecialties from "../components/companyDetails/CompanySpecialties";
import CompanyCulture from "../components/companyDetails/CompanyCulture";
import CompanyBenefits from "../components/companyDetails/CompanyBenefits";
import CompanyTechnologies from "../components/companyDetails/CompanyTechnologies";
import CompanySidebar from "../components/companyDetails/CompanySidebar";
import CompanyJobs from "../components/companyDetails/CompanyJobs";
import SimilarCompanies from "../components/companyDetails/SimilarCompanies";

import { getCompanyProfile } from "../utils/getCompanyProfile";

function CompanyDetails() {
  const { slug } = useParams();

  const company = getCompanyProfile(slug);

  // Invalid company handling
  if (!company) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">

        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center shadow-sm">

          <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">

            <SearchX
              size={44}
              aria-hidden="true"
            />

          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Company Not Found
          </h1>

          <p className="text-slate-500 mt-4 leading-relaxed">

            The company you are looking for does not
            exist or may no longer be available.

          </p>

          <Link
            to="/companies"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl mt-7 transition-colors"
          >

            Browse Companies

            <ArrowRight
              size={18}
              aria-hidden="true"
            />

          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">

        {/* Breadcrumb Navigation */}
        <CompanyBreadcrumb
          companyName={company.name}
        />

        {/* Back Navigation */}
        <Link
          to="/companies"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 mb-6 transition-colors"
        >

          <ArrowLeft
            size={18}
            aria-hidden="true"
          />

          Back to Companies

        </Link>

        {/* Company Profile Header */}
        <CompanyDetailsHeader company={company} />


        {/* Responsive Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mt-6 sm:mt-8 items-start">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 min-w-0 space-y-6">

            <CompanyAbout company={company} />

            <MissionVision company={company} />

            <CompanySpecialties company={company} />

            <CompanyCulture company={company} />

            <CompanyBenefits company={company} />

            <CompanyTechnologies company={company} />

          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 min-w-0">

            <CompanySidebar company={company} />

          </div>

        </div>

        {/* Full-Width Company Job Openings */}
        <div className="mt-6 sm:mt-8">

          <CompanyJobs company={company} />

        </div>
        {/* Similar Companies */}
        <div className="mt-6 sm:mt-8">
          <SimilarCompanies company={company} />
        </div>

        {/* Demonstration Notice */}
        <p className="text-center text-sm text-slate-500 mt-8">

          This company profile contains illustrative
          information for demonstration purposes.

        </p>

      </div>

    </main>
  );
}

export default CompanyDetails;
