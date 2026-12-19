
import { Link } from "react-router-dom";
import {
  Bookmark,
  MapPin,
  BriefcaseBusiness,
  Clock,
  ArrowRight,
  IndianRupee,
} from "lucide-react";

function JobCard({ job, isSaved, onToggleSave }) {
  return (
    <article className="group flex flex-col h-full bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Company Header */}
      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-3 min-w-0">

          <div
            className={`w-14 h-14 shrink-0 flex items-center justify-center rounded-xl text-2xl font-bold ${job.background} ${job.color}`}
          >
            {job.initial}
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">
              {job.company}
            </h3>

            <p className="text-xs text-slate-500">
              Sample listing
            </p>
          </div>

        </div>

        {/* Save Job Button */}
        <button
          type="button"
          aria-label={`Save job: ${job.title}`}
          onClick={() => onToggleSave(job.id)}
          // aria-label={isSaved ? "Remove saved job" : "Save job"}
          aria-pressed={isSaved}
          title={isSaved ? "Remove saved job" : "Save job"}
          className={`p-2.5 rounded-lg cursor-pointer transition-colors ${
            isSaved
              ? "bg-blue-100 text-blue-600"
              : "bg-slate-100 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
          }`}
        >
          <Bookmark
            size={20}
            fill={isSaved ? "currentColor" : "none"}
          />
        </button>

      </div>

      {/* Job Title */}
      <Link
        to={`/jobs/${job.id}`}
        className="mt-5 text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors"
      >
        {job.title}
      </Link>

      {/* Job Information */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-4 text-sm text-slate-500">

        <span className="flex items-center gap-1.5">
          <MapPin size={16} />
          {job.location}
        </span>

        <span className="flex items-center gap-1.5">
          <BriefcaseBusiness size={16} />
          {job.type}
        </span>

        <span className="flex items-center gap-1.5">
          <Clock size={16} />
          {job.experience}
        </span>

      </div>

      {/* Salary */}
      <div className="flex items-center gap-2 mt-5 text-green-600 font-semibold">

        <IndianRupee size={18} />

        <span>{job.salary.replace("₹", "")}</span>

      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mt-5 mb-6">

        {job.skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-md text-xs font-medium"
          >
            {skill}
          </span>
        ))}

      </div>

      {/* Card Footer */}
      <div className="mt-auto pt-5 border-t border-slate-100">

        <Link
          to={`/jobs/${job.id}`}
          aria-label={`View details for ${job.title}`}
          className="flex items-center justify-center gap-2 w-full px-5 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300"
        >
          View Details
          <ArrowRight size={18} />
        </Link>

      </div>

    </article>
  );
}

export default JobCard;
