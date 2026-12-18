
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import JobCard from "../jobs/JobCard";
import { jobs } from "../../data/jobs";

function FeaturedJobs() {
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const stored = localStorage.getItem("savedJobs");
      const parsed = JSON.parse(stored || "[]");

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Save bookmarked jobs in browser storage
  useEffect(() => {
    try {
      localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
      );
    } catch {
      // Storage may be unavailable
    }
  }, [savedJobs]);

  // Toggle bookmark
  const toggleSaveJob = (jobId) => {
    setSavedJobs((previous) =>
      previous.includes(jobId)
        ? previous.filter((id) => id !== jobId)
        : [...previous, jobId]
    );
  };

  // Get featured jobs
  const featuredJobs = jobs
    .filter((job) => job.featured)
    .slice(0, 6);

  return (
    <section className="bg-slate-50 py-12 md:py-20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">

          <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold uppercase tracking-wider mb-4">

            <BriefcaseBusiness size={18} />

            Discover Your Next Career

          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Featured{" "}
            <span className="text-blue-600">
              Jobs
            </span>
          </h2>

          <p className="mt-4 text-slate-500 leading-relaxed">
            Explore opportunities that match your skills,
            interests, and professional career goals.
          </p>

        </div>

        {/* Featured Jobs Grid */}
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
        <div className="flex justify-center mt-10">

          <Link
            to="/jobs"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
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
