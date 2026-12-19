
import {
  ClipboardList,
  CalendarDays,
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  GraduationCap,
  Building2,
  Users,
  Layers,
  Building,
  BookOpen,
  Info,
} from "lucide-react";

import OverviewItem from "./OverviewItem";

import { formatDate } from "../../utils/formatDate";

function JobOverview({ job }) {

  const overviewItems = [
    {
      id: "postedDate",
      icon: CalendarDays,
      label: "Posted Date",
      value: formatDate(job.postedDate),
    },
    {
      id: "location",
      icon: MapPin,
      label: "Location",
      value: job.location,
    },
    {
      id: "type",
      icon: BriefcaseBusiness,
      label: "Job Type",
      value: job.type,
    },
    {
      id: "salary",
      icon: IndianRupee,
      label: "Salary",
      value: job.salary,
    },
    {
      id: "experience",
      icon: GraduationCap,
      label: "Experience",
      value: job.experience,
    },
    {
      id: "workMode",
      icon: Building2,
      label: "Work Mode",
      value: job.workMode,
    },
    {
      id: "openings",
      icon: Users,
      label: "Job Openings",
      value: Number.isInteger(job.openings)
        ? `${job.openings} ${
            job.openings === 1
              ? "Position"
              : "Positions"
          }`
        : "Not specified",
    },
    {
      id: "department",
      icon: Layers,
      label: "Department",
      value: job.department,
    },
    {
      id: "industry",
      icon: Building,
      label: "Industry",
      value: job.industry,
    },
    {
      id: "education",
      icon: BookOpen,
      label: "Education",
      value: job.education,
    },
  ];

  return (
    <section
      aria-labelledby="job-overview-heading"
      className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm p-5 sm:p-6 lg:p-7 min-w-0"
    >

      {/* Sidebar Header */}
      <div className="flex items-center gap-3 mb-6">

        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">

          <ClipboardList
            size={25}
            aria-hidden="true"
          />

        </div>

        <div className="min-w-0">

          <h2
            id="job-overview-heading"
            className="text-xl font-bold text-slate-900"
          >
            Job Overview
          </h2>

          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Important details about this role
          </p>

        </div>

      </div>

      {/* Divider */}
      <div
        aria-hidden="true"
        className="border-t border-slate-200 mb-6"
      />

      {/* Job Overview Items */}
      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-6">

        {overviewItems.map((item) => (

          <OverviewItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            value={item.value}
          />

        ))}

      </dl>

      {/* Sample Listing Notice */}
      <div className="border-t border-slate-200 mt-7 pt-5">

        <div className="flex items-start gap-2.5 bg-slate-50 border border-slate-100 rounded-xl p-3">

          <Info
            size={17}
            className="text-slate-500 shrink-0 mt-0.5"
            aria-hidden="true"
          />

          <p className="text-xs text-slate-500 leading-relaxed">
            This information belongs to a sample job
            listing and is provided for demonstration
            purposes.
          </p>

        </div>

      </div>

    </section>
  );
}

export default JobOverview;
