
import {
  Check,
  CircleCheck,
  Clock3,
  CodeXml,
} from "lucide-react";

const statusConfig = {
  completed: {
    label: "Completed",
    icon: Check,
    marker: "bg-emerald-600 text-white",
    badge: "bg-emerald-50 text-emerald-700",
    cardIcon: "bg-emerald-100 text-emerald-600",
    border: "hover:border-emerald-300",
    highlight: "text-emerald-600",
  },

  "in-progress": {
    label: "In Progress",
    icon: CodeXml,
    marker: "bg-blue-600 text-white",
    badge: "bg-blue-50 text-blue-700",
    cardIcon: "bg-blue-100 text-blue-600",
    border: "border-blue-200 hover:border-blue-400",
    highlight: "text-blue-600",
  },

  upcoming: {
    label: "Upcoming",
    icon: Clock3,
    marker: "bg-slate-200 text-slate-600",
    badge: "bg-slate-100 text-slate-600",
    cardIcon: "bg-slate-100 text-slate-600",
    border: "hover:border-slate-400",
    highlight: "text-slate-500",
  },
};

function TimelineItem({ milestone, index }) {
  const Icon = milestone.icon;

  const status =
    statusConfig[milestone.status] ??
    statusConfig.upcoming;

  const StatusIcon = status.icon;

  const isLeft = index % 2 === 0;

  return (
    <li
      className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-5 lg:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] lg:gap-6"
    >

      {/* Timeline Marker */}

      <div className="relative z-10 col-start-1 row-start-1 flex justify-center lg:col-start-2">

        <div
          aria-hidden="true"
          className={`
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-full ring-4 ring-white
            shadow-md sm:h-12 sm:w-12
            ${status.marker}
          `}
        >
          <StatusIcon
            size={21}
            strokeWidth={2}
          />
        </div>

      </div>

      {/* Timeline Card */}

      <article
        className={`
          group col-start-2 row-start-1
          min-w-0 rounded-2xl border
          border-slate-200 bg-white p-4
          shadow-sm
          transition-[border-color,box-shadow]
          duration-300 hover:shadow-lg
          motion-reduce:transition-none
          sm:rounded-3xl sm:p-6 lg:p-8
          ${status.border}
          ${
            isLeft
              ? "lg:col-start-1"
              : "lg:col-start-3"
          }
        `}
      >

        {/* Card Header */}

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div
            className={`
              flex h-12 w-12 shrink-0
              items-center justify-center
              rounded-xl sm:h-14 sm:w-14
              ${status.cardIcon}
            `}
          >
            <Icon
              size={26}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>

          <span
            className={`
              inline-flex items-center
              gap-1.5 rounded-full px-3 py-1.5
              text-xs font-semibold
              ${status.badge}
            `}
          >
            <StatusIcon
              size={13}
              aria-hidden="true"
            />

            {status.label}

          </span>

        </div>

        {/* Phase Number */}

        <p className="mt-5 text-xs font-bold tracking-widest text-slate-500 sm:text-sm">

          PHASE{" "}

          {String(milestone.id).padStart(2, "0")}

        </p>

        {/* Phase Title */}

        <h3 className="mt-2 wrap-break-word text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">

          {milestone.title}

        </h3>

        {/* Phase Description */}

        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">

          {milestone.description}

        </p>

        {/* Phase Highlights */}

        <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5">

          {milestone.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5"
            >

              <CircleCheck
                size={17}
                aria-hidden="true"
                className={`
                  mt-0.5 shrink-0
                  ${status.highlight}
                `}
              />

              <span className="text-sm leading-relaxed text-slate-700">

                {highlight}

              </span>

            </li>
          ))}

        </ul>

      </article>

    </li>
  );
}

export default TimelineItem;
