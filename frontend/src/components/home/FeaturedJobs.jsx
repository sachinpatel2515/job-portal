
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
} from "lucide-react";

import JobCard from "../jobs/JobCard";
import { jobs } from "../../data/jobs";
import useSavedJobs from "../../hooks/useSavedJobs";

function FeaturedJobs() {

  const {
    savedJobs,
    toggleSaveJob,
  } = useSavedJobs();

  const featuredJobs = jobs
    .filter((job) => job.featured)
    .slice(0, 6);

  return (
    <section className="bg-slate-50 py-16 md:py-24">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-5">

            <BriefcaseBusiness size={18} />

            Featured Opportunities

          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">

            Explore Featured{" "}

            <span className="text-blue-600">
              Jobs
            </span>

          </h2>

          <p className="mt-4 text-slate-500 leading-relaxed">

            Discover career opportunities that match
            your skills and professional goals.

          </p>

        </div>

        {/* Featured Job Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {featuredJobs.map((job) => (

            <JobCard
              key={job.id}
              job={job}
              isSaved={savedJobs.includes(job.id)}
              onToggleSave={toggleSaveJob}
            />

          ))}

        </div>

        {/* View All Jobs */}
        <div className="mt-12 text-center">

          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >

            View All Jobs

            <ArrowRight size={20} />

          </Link>

        </div>

      </div>

    </section>
  );
}

export default FeaturedJobs;
