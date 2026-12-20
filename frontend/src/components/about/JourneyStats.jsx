
import {
  Layers3,
  CircleCheck,
  CodeXml,
  Clock3,
} from "lucide-react";

function JourneyStats({ milestones = [] }) {
  const total = milestones.length;

  const completed = milestones.filter(
    (item) => item.status === "completed"
  ).length;

  const inProgress = milestones.filter(
    (item) => item.status === "in-progress"
  ).length;

  const upcoming = milestones.filter(
    (item) => item.status === "upcoming"
  ).length;

  const stats = [
    {
      id: "total",
      icon: Layers3,
      value: total,
      label: "Total Phases",
      theme: "bg-indigo-100 text-indigo-600",
    },

    {
      id: "completed",
      icon: CircleCheck,
      value: completed,
      label: "Completed",
      theme: "bg-emerald-100 text-emerald-600",
    },

    {
      id: "in-progress",
      icon: CodeXml,
      value: inProgress,
      label: "In Progress",
      theme: "bg-blue-100 text-blue-600",
    },

    {
      id: "upcoming",
      icon: Clock3,
      value: upcoming,
      label: "Upcoming",
      theme: "bg-slate-100 text-slate-600",
    },
  ];

  const completionPercentage =
    total > 0
      ? Math.round((completed / total) * 100)
      : 0;

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* Statistics Grid */}

      <dl className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.id}
              className="flex min-w-0 flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm sm:p-6"
            >

              <div
                className={`
                  mb-4 flex h-11 w-11
                  items-center justify-center
                  rounded-xl sm:h-14 sm:w-14
                  ${stat.theme}
                `}
              >
                <Icon
                  size={25}
                  aria-hidden="true"
                />
              </div>

              <dt className="text-xs font-medium text-slate-500 sm:text-sm">

                {stat.label}

              </dt>

              <dd className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">

                {stat.value}

              </dd>

            </div>
          );
        })}

      </dl>

      {/* Overall Progress */}

      <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-4 sm:p-6">

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

          <p className="text-sm font-semibold text-slate-700">

            Completed Development Phases

          </p>

          <span className="text-sm font-bold text-blue-600">

            {completionPercentage}%

          </span>

        </div>

        <div
          role="progressbar"
          aria-label="Completed development phases"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completionPercentage}
          className="h-3 overflow-hidden rounded-full bg-slate-200"
        >

          <div
            className="h-full rounded-full bg-linear-to-r from-blue-600 to-indigo-600"
            style={{
              width: `${completionPercentage}%`,
            }}
          />

        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-500 sm:text-sm">

          {completed} of {total} development phases
          completed. This represents completed
          phases, not the percentage of total
          development effort.

        </p>

      </div>

    </div>
  );
}

export default JourneyStats;
