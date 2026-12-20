
import CompanyOverview from "./CompanyOverview";
import CompanyCareerCard from "./CompanyCareerCard";

function CompanySidebar({ company }) {
  return (
    <aside
      aria-label="Company information and career opportunities"
      className="space-y-6 min-w-0"
    >

      {/* Company Information */}
      <CompanyOverview company={company} />

      {/* Career Opportunities */}
      <CompanyCareerCard company={company} />

    </aside>
  );
}

export default CompanySidebar;
