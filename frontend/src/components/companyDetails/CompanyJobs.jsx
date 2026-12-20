
import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

import CompanySection from "./CompanySection";
import EmptyCompanyJobs from "./EmptyCompanyJobs";

import JobCard from "../jobs/JobCard";

import useSavedJobs from "../../hooks/useSavedJobs";

import {
  getCompanyOpenings,
} from "../../utils/getCompanyOpenings";

function CompanyJobs({ company }) {
  const {
    savedJobs,
    toggleSaveJob,
  } = useSavedJobs();

  const jobs = getCompanyOpenings(company.slug);

  const jobCount = jobs.length;

  return (
    <div
      id="company-jobs"
      className="scroll-mt-28"
      tabIndex={-1}
    >

      <CompanySection
        title={`Open Positions at ${company.name}`}
        icon={BriefcaseBusiness}
      >

        {/* Section Description */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

          <p className="text-sm sm:text-base text-slate-500">

            {jobCount === 1
              ? "1 available job listing"
              : `${jobCount} available job listings`}

          </p>

          <span className="self-start inline-flex items-center gap-2 bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1.5 rounded-full text-xs font-semibold">

            <BriefcaseBusiness
              size={15}
              aria-hidden="true"
            />

            {jobCount}{" "}
            {jobCount === 1 ? "Opening" : "Openings"}

          </span>

        </div>

        {/* Company Job Listings */}
        {jobCount > 0 ? (

          <>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

              {jobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={savedJobs.includes(job.id)}
                  onToggleSave={toggleSaveJob}
                />
              ))}

            </div>

            {/* Browse More Jobs */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6 pt-6 border-t border-slate-200">

              <p className="text-xs text-slate-500 leading-relaxed">

                These are sample job listings provided
                for demonstration purposes.

              </p>

              <Link
                to="/jobs"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 shrink-0 transition-colors"
              >

                Browse All Jobs

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform"
                />

              </Link>

            </div>

          </>

        ) : (

          <EmptyCompanyJobs
            companyName={company.name}
          />

        )}

      </CompanySection>

    </div>
  );
}

export default CompanyJobs;
