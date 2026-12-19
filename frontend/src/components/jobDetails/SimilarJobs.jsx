
import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

import JobCard from "../jobs/JobCard";

import { jobs } from "../../data/jobs";

import { getSimilarJobs } from "../../utils/getSimilarJobs";

import useSavedJobs from "../../hooks/useSavedJobs";

function SimilarJobs({ job }) {

  const {
    savedJobs,
    toggleSaveJob,
  } = useSavedJobs();

  const similarJobs = getSimilarJobs(
    job,
    jobs,
    4
  );

  const categoryQuery = new URLSearchParams();

  if (job.category) {
    categoryQuery.set("category", job.category);
  }

  const explorePath = categoryQuery.toString()
    ? `/jobs?${categoryQuery.toString()}`
    : "/jobs";

  // Hide the section when no recommendations exist
  if (similarJobs.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="similar-jobs-heading"
      className="mt-10 sm:mt-14 lg:mt-16"
    >

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">

        <div className="flex items-start gap-3 sm:gap-4">

          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">

            <BriefcaseBusiness
              size={26}
              aria-hidden="true"
            />

          </div>

          <div className="min-w-0">

            <h2
              id="similar-jobs-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Similar Jobs
            </h2>

            <p className="text-sm sm:text-base text-slate-500 mt-1.5 leading-relaxed">
              Explore related career opportunities
              based on this job.
            </p>

          </div>

        </div>

        {/* View More Link */}
        <Link
          to={explorePath}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors shrink-0"
        >

          View More Jobs

          <ArrowRight
            size={18}
            className="group-hover:translate-x-1 transition-transform"
            aria-hidden="true"
          />

        </Link>

      </div>

      {/* Recommended Jobs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">

        {similarJobs.map((similarJob) => (

          <JobCard
            key={similarJob.id}
            job={similarJob}
            isSaved={savedJobs.includes(similarJob.id)}
            onToggleSave={toggleSaveJob}
          />

        ))}

      </div>

      {/* Recommendation Notice */}
      <p className="text-xs text-slate-500 mt-5 leading-relaxed">
        Recommendations are based on similarities
        in job categories, skills, employment types,
        locations and experience requirements.
      </p>

      {/* Explore More Jobs */}
      <div className="flex justify-center mt-8">

        <Link
          to="/jobs"
          className="group inline-flex items-center justify-center gap-2 border border-blue-200 bg-white hover:bg-blue-600 hover:border-blue-600 text-blue-600 hover:text-white font-semibold rounded-xl px-6 py-3.5 transition-colors duration-300"
        >

          Explore All Jobs

          <ArrowRight
            size={19}
            className="group-hover:translate-x-1 transition-transform"
            aria-hidden="true"
          />

        </Link>

      </div>

    </section>
  );
}

export default SimilarJobs;
