
import {
  Building2,
  MapPin,
  Users,
  CalendarDays,
  BriefcaseBusiness,
  Globe,
  Info,
} from "lucide-react";

import CompanySection from "./CompanySection";
import CompanyOverviewItem from "./CompanyOverviewItem";

function CompanyOverview({ company }) {
  const overviewItems = [
    {
      id: 1,
      icon: Building2,
      label: "Industry",
      value: company.industry,
    },
    {
      id: 2,
      icon: MapPin,
      label: "Headquarters",
      value: company.headquarters,
    },
    {
      id: 3,
      icon: Users,
      label: "Company Size",
      value: company.size,
    },
    {
      id: 4,
      icon: CalendarDays,
      label: "Founded",
      value: company.founded,
    },
    {
      id: 5,
      icon: BriefcaseBusiness,
      label: "Job Listings",
      value: company.jobCount ?? 0,
    },
    {
      id: 6,
      icon: Globe,
      label: "Company Type",
      value: company.companyType,
    },
  ];

  return (
    <CompanySection
      title="Company Overview"
      icon={Building2}
    >

      {/* Company Information */}
      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">

        {overviewItems.map((item) => (
          <CompanyOverviewItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            value={item.value}
          />
        ))}

      </dl>

      {/* Information Notice */}
      <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 mt-6">

        <Info
          size={19}
          className="text-blue-600 shrink-0 mt-0.5"
          aria-hidden="true"
        />

        <p className="text-xs text-slate-600 leading-relaxed">

          Company information is illustrative and
          provided for demonstration purposes.

        </p>

      </div>

    </CompanySection>
  );
}

export default CompanyOverview;
