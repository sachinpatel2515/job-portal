
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Bookmark,
  BookmarkCheck,
  Trash2,
  ArrowRight,
  BriefcaseBusiness,
  AlertTriangle,
} from "lucide-react";

import JobCard from "../components/jobs/JobCard";
import useSavedJobs from "../hooks/useSavedJobs";
import { jobs } from "../data/jobs";

function SavedJobs() {

  const {
    savedJobs,
    toggleSaveJob,
    clearSavedJobs,
  } = useSavedJobs();

  const [showConfirmation, setShowConfirmation] =
    useState(false);

  // Retrieve complete saved job records
  const savedJobRecords = savedJobs
    .map((id) => jobs.find((job) => job.id === id))
    .filter(Boolean)
    .reverse();

  const handleClearAll = () => {
    clearSavedJobs();
    setShowConfirmation(false);
  };

  return (
    <main className="bg-slate-50 min-h-screen">

      {/* Page Header */}
      <section className="bg-linear-to-br from-blue-50 via-white to-indigo-50 border-b border-slate-200 py-14 md:py-20">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <div className="w-16 h-16 mx-auto flex items-center justify-center bg-blue-100 text-blue-600 rounded-2xl mb-6">

            <BookmarkCheck size={32} />

          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-slate-900">

            My Saved{" "}

            <span className="text-blue-600">
              Jobs
            </span>

          </h1>

          <p className="max-w-2xl mx-auto mt-4 text-slate-500 leading-relaxed">

            Keep track of your favourite job opportunities
            and revisit them whenever you are ready.

          </p>

        </div>

      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">

        {/* Results Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

          <div>

            <h2 className="text-2xl font-bold text-slate-900">

              {savedJobRecords.length} Saved{" "}

              {savedJobRecords.length === 1
                ? "Job"
                : "Jobs"}

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              Your bookmarked career opportunities.

            </p>

          </div>

          {savedJobs.length > 0 && (

            <button
              type="button"
              onClick={() => setShowConfirmation(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-red-200 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-50 cursor-pointer transition-colors"
            >

              <Trash2 size={17} />

              Clear All

            </button>

          )}

        </div>

        {/* Clear All Confirmation */}
        {showConfirmation && (

          <div className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-8">

            <div className="flex items-start gap-3">

              <AlertTriangle
                size={24}
                className="text-red-600 shrink-0"
              />

              <div>

                <h3 className="font-bold text-slate-900">

                  Remove all saved jobs?

                </h3>

                <p className="mt-2 text-sm text-slate-600">

                  All bookmarked jobs will be removed
                  from your saved jobs collection.

                </p>

                <div className="flex flex-wrap gap-3 mt-5">

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmation(false)
                    }
                    className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-100 cursor-pointer"
                  >

                    Cancel

                  </button>

                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="px-5 py-2.5 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 cursor-pointer"
                  >

                    Remove All

                  </button>

                </div>

              </div>

            </div>

          </div>

        )}

        {/* Saved Job Cards */}
        {savedJobRecords.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {savedJobRecords.map((job) => (

              <JobCard
                key={job.id}
                job={job}
                isSaved={true}
                onToggleSave={toggleSaveJob}
              />

            ))}

          </div>

        ) : (

          /* Empty State */
          <div className="bg-white border border-slate-200 rounded-2xl flex flex-col items-center text-center py-20 px-6">

            <div className="w-24 h-24 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center">

              <Bookmark size={42} />

            </div>

            <h2 className="mt-7 text-2xl md:text-3xl font-bold text-slate-900">

              No Saved Jobs Yet

            </h2>

            <p className="max-w-md mt-4 text-slate-500 leading-relaxed">

              Explore available job opportunities and
              bookmark the ones you are interested in.
              They will appear here.

            </p>

            <Link
              to="/jobs"
              className="mt-7 inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >

              <BriefcaseBusiness size={20} />

              Browse Jobs

              <ArrowRight size={18} />

            </Link>

          </div>

        )}

      </section>

    </main>
  );
}

export default SavedJobs;
