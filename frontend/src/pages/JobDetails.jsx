
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, BriefcaseBusiness } from "lucide-react";
import { jobs } from "../data/jobs";

function JobDetails() {
  const { id } = useParams();

  const job = jobs.find(
    (item) => item.id === Number(id)
  );

  if (!job) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-20 text-center">

        <h1 className="text-3xl font-bold text-slate-900">
          Job Not Found
        </h1>

        <Link
          to="/jobs"
          className="inline-block mt-6 text-blue-600 font-semibold"
        >
          Browse All Jobs
        </Link>

      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <Link
        to="/jobs"
        className="inline-flex items-center gap-2 text-blue-600 font-medium mb-8"
      >
        <ArrowLeft size={18} />
        Back to Jobs
      </Link>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10">

        <div className="flex items-center gap-4">

          <div
            className={`w-16 h-16 shrink-0 flex items-center justify-center rounded-xl text-3xl font-bold ${job.background} ${job.color}`}
          >
            {job.initial}
          </div>

          <div>
            <h1 className="text-2xl md:text-4xl font-bold text-slate-900">
              {job.title}
            </h1>

            <p className="text-slate-500 mt-2">
              {job.company}
            </p>
          </div>

        </div>

        <div className="flex flex-wrap gap-5 mt-6 text-slate-600">

          <span className="flex items-center gap-2">
            <MapPin size={18} />
            {job.location}
          </span>

          <span className="flex items-center gap-2">
            <BriefcaseBusiness size={18} />
            {job.type}
          </span>

        </div>

        <p className="mt-6 text-xl font-semibold text-green-600">
          {job.salary}
        </p>

        <p className="mt-3 text-slate-600">
          Experience: {job.experience}
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8">
          Required Skills
        </h2>

        <div className="flex flex-wrap gap-3 mt-4">

          {job.skills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm"
            >
              {skill}
            </span>
          ))}

        </div>

        <p className="mt-8 text-sm text-slate-500">
          This is a demonstration job listing.
        </p>

      </div>

    </main>
  );
}

export default JobDetails;
