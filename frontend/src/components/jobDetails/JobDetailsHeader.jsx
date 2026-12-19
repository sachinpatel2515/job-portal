import {
    MapPin,
    BriefcaseBusiness,
    IndianRupee,
    GraduationCap,
    Building2,
    CalendarDays,
    Users,
} from "lucide-react";

import { formatDate } from "../../utils/formatDate";

import JobActions from "./JobActions";

function JobDetailsHeader({ job }) {

    const jobHighlights = [
        {
            id: "type",
            icon: BriefcaseBusiness,
            value: job.type,
        },
        {
            id: "salary",
            icon: IndianRupee,
            value: job.salary?.replace("₹", ""),
        },
        {
            id: "experience",
            icon: GraduationCap,
            value: job.experience,
        },
        {
            id: "workMode",
            icon: Building2,
            value: job.workMode,
        },
    ];

    return (
        <section
            aria-labelledby="job-title"
            className="relative overflow-hidden bg-white border border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm"
        >

            {/* Decorative Top Border */}
            <div
                aria-hidden="true"
                className="h-1.5 bg-linear-to-r from-blue-600 via-indigo-500 to-blue-400"
            />

            <div className="p-5 sm:p-8 lg:p-10">

                {/* Company Logo and Job Information */}
                <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-6">

                    {/* Company Logo */}
                    <div
                        aria-hidden="true"
                        className={`w-18 h-18 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl font-bold shrink-0 ${job.background || "bg-blue-100"
                            } ${job.color || "text-blue-600"
                            }`}
                    >
                        {job.initial || job.company?.charAt(0)}
                    </div>

                    {/* Job Information */}
                    <div className="flex-1 min-w-0">

                        {/* Sample Listing Badge */}
                        <span className="inline-flex items-center bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                            Sample Listing
                        </span>

                        {/* Job Title */}
                        <h1
                            id="job-title"
                            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight wrap-break-word"
                        >
                            {job.title}
                        </h1>

                        {/* Company Name */}
                        <p className="text-lg font-semibold text-slate-700 mt-2">
                            {job.company}
                        </p>

                        {/* Location */}
                        <div className="flex items-center gap-2 text-slate-500 mt-2">

                            <MapPin
                                size={18}
                                className="shrink-0"
                                aria-hidden="true"
                            />

                            <span>{job.location}</span>

                        </div>

                    </div>

                </div>

                {/* Job Highlights */}
                <div className="flex flex-wrap gap-3 mt-7">

                    {jobHighlights.map((item) => {
                        const Icon = item.icon;

                        if (!item.value) {
                            return null;
                        }

                        return (
                            <div
                                key={item.id}
                                className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 sm:px-4 py-2.5 text-sm font-medium text-slate-700 min-w-0"
                            >

                                <Icon
                                    size={18}
                                    className="text-blue-600 shrink-0"
                                    aria-hidden="true"
                                />

                                <span className="wrap-break-word">
                                    {item.value}
                                </span>

                            </div>
                        );
                    })}

                </div>

                {/* Posted Date and Openings */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-6 text-sm text-slate-500">

                    <div className="flex items-center gap-2">

                        <CalendarDays
                            size={17}
                            className="text-slate-400 shrink-0"
                            aria-hidden="true"
                        />

                        <span>
                            Posted: {formatDate(job.postedDate)}
                        </span>

                    </div>

                    {Number.isInteger(job.openings) && (
                        <div className="flex items-center gap-2">

                            <Users
                                size={17}
                                className="text-slate-400 shrink-0"
                                aria-hidden="true"
                            />

                            <span>
                                {job.openings}{" "}
                                {job.openings === 1 ? "Opening" : "Openings"}
                            </span>

                        </div>
                    )}

                </div>

                {/* Divider */}

                {/* Divider and Job Actions */}
                <div className="border-t border-slate-200 mt-7 pt-7">

                    <JobActions key={job.id} job={job} />

                    <p className="text-xs text-slate-500 mt-4">
                        This is a sample job listing provided for
                        demonstration purposes. Actual application
                        submission will be enabled after backend
                        authentication is integrated.
                    </p>

                </div>


            </div>

        </section>
    );
}

export default JobDetailsHeader;
