
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  SearchX,
} from "lucide-react";

import JobBreadcrumb from "../components/jobDetails/JobBreadcrumb";
import JobDetailsHeader from "../components/jobDetails/JobDetailsHeader";
import JobDescription from "../components/jobDetails/JobDescription";
import JobOverview from "../components/jobDetails/JobOverview";
import CompanyInfo from "../components/jobDetails/CompanyInfo";
import SimilarJobs from "../components/jobDetails/SimilarJobs";

import { getJobDetails } from "../utils/getJobDetails";

function JobDetails() {

  const { id } = useParams();

  const job = getJobDetails(id);

  // Invalid or unavailable job
  if (!job) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-16">

        <div className="max-w-lg w-full bg-white border border-slate-200 rounded-3xl shadow-sm p-8 sm:p-12 text-center">

          <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">

            <SearchX
              size={44}
              className="text-blue-600"
              aria-hidden="true"
            />

          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Job Not Found
          </h1>

          <p className="text-slate-500 leading-relaxed mt-4">
            The job you are looking for could not be found.
            Explore other opportunities on our job listing page.
          </p>

          <Link
            to="/jobs"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl mt-7 transition-colors"
          >
            Browse Jobs
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">

        {/* Breadcrumb */}
        <JobBreadcrumb title={job.title} />

        {/* Back to Jobs */}
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 mb-6 transition-colors"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Jobs
        </Link>

        {/* Job Details Header */}
        <JobDetailsHeader job={job} />


        {/* Main Job Details Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mt-8 items-start">

          {/* Left Side - Main Content */}
          <div className="lg:col-span-8 min-w-0 space-y-6">

            <JobDescription job={job} />

            {/* Company Information */}
            <CompanyInfo job={job} />

          </div>

          {/* Right Side - Job Overview */}
          <aside
            aria-label="Additional job information"
            className="lg:col-span-4 min-w-0 space-y-6"
          >

            <JobOverview job={job} />

          </aside>

        </div>

        {/* Similar Jobs - Step 2.7 */}
        <SimilarJobs job={job} />

        {/* Job Overview - Step 2.4 */}
      </div>

    </main>
  );
}

export default JobDetails;
