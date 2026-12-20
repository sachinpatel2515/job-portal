
import { CircleCheck } from "lucide-react";

const themes = {
  blue: {
    accent: "bg-blue-600",
    icon: "bg-blue-100 text-blue-600",
    text: "text-blue-600",
    border: "hover:border-blue-300",
    shadow: "hover:shadow-blue-900/5",
    glow: "bg-blue-100",
  },

  purple: {
    accent: "bg-purple-600",
    icon: "bg-purple-100 text-purple-600",
    text: "text-purple-600",
    border: "hover:border-purple-300",
    shadow: "hover:shadow-purple-900/5",
    glow: "bg-purple-100",
  },
};

function MissionVisionCard({
  icon: Icon,
  label,
  title,
  description,
  points = [],
  theme = "blue",
}) {
  const colors = themes[theme] ?? themes.blue;

  return (
    <article
      className={`group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl ${colors.border} ${colors.shadow}`}
    >

      {/* Top Accent */}

      <div
        aria-hidden="true"
        className={`h-1.5 w-full ${colors.accent}`}
      />

      {/* Decorative Glow */}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-60 blur-3xl ${colors.glow}`}
      />

      {/* Card Content */}

      <div className="relative flex flex-1 flex-col p-6 sm:p-8 lg:p-10">

        {/* Icon */}

        <div
          className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 motion-safe:group-hover:scale-110 sm:h-20 sm:w-20 ${colors.icon}`}
        >
          <Icon
            size={36}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        {/* Label */}

        <span
          className={`text-xs font-bold tracking-widest sm:text-sm ${colors.text}`}
        >
          {label}
        </span>

        {/* Title */}

        <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h3>

        {/* Description */}

        <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>

        {/* Key Points */}

        <div className="mt-auto pt-7">

          <ul className="space-y-4 border-t border-slate-200 pt-6">

            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3"
              >

                <CircleCheck
                  size={21}
                  aria-hidden="true"
                  className={`mt-0.5 shrink-0 ${colors.text}`}
                />

                <span className="text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
                  {point}
                </span>

              </li>
            ))}

          </ul>

        </div>

      </div>

    </article>
  );
}

export default MissionVisionCard;
