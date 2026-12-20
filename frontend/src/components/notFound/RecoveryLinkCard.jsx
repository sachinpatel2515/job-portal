
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const themes = {
  blue: {
    icon: "bg-blue-100 text-blue-600",
    border: "hover:border-blue-300",
    arrow: "group-hover:text-blue-600",
  },

  purple: {
    icon: "bg-purple-100 text-purple-600",
    border: "hover:border-purple-300",
    arrow: "group-hover:text-purple-600",
  },

  emerald: {
    icon: "bg-emerald-100 text-emerald-600",
    border: "hover:border-emerald-300",
    arrow: "group-hover:text-emerald-600",
  },

  orange: {
    icon: "bg-orange-100 text-orange-600",
    border: "hover:border-orange-300",
    arrow: "group-hover:text-orange-600",
  },

  cyan: {
    icon: "bg-cyan-100 text-cyan-600",
    border: "hover:border-cyan-300",
    arrow: "group-hover:text-cyan-600",
  },

  pink: {
    icon: "bg-pink-100 text-pink-600",
    border: "hover:border-pink-300",
    arrow: "group-hover:text-pink-600",
  },
};

function RecoveryLinkCard({ item }) {
  const Icon = item.icon;

  const theme = themes[item.theme] ?? themes.blue;

  return (
    <Link
      to={item.link}
      className={`
        group relative flex h-full min-w-0
        flex-col rounded-2xl border
        border-slate-200 bg-white p-4
        text-left shadow-sm
        transition-[border-color,box-shadow,transform]
        duration-300 hover:shadow-lg
        motion-safe:hover:-translate-y-1
        motion-reduce:transition-none
        sm:p-6
        ${theme.border}
      `}
    >

      {/* Card Header */}

      <div className="flex items-start justify-between gap-3">

        <div
          className={`
            flex h-12 w-12 shrink-0
            items-center justify-center
            rounded-xl transition-transform
            duration-300
            motion-safe:group-hover:scale-110
            motion-reduce:transition-none
            sm:h-14 sm:w-14
            ${theme.icon}
          `}
        >

          <Icon
            size={25}
            strokeWidth={1.8}
            aria-hidden="true"
          />

        </div>

        <ArrowUpRight
          size={20}
          aria-hidden="true"
          className={`
            shrink-0 text-slate-400
            transition-[color,transform]
            duration-300
            motion-safe:group-hover:translate-x-0.5
            motion-safe:group-hover:-translate-y-0.5
            motion-reduce:transition-none
            ${theme.arrow}
          `}
        />

      </div>

      {/* Card Title */}

      <h3 className="mt-5 wrap-break-word text-lg font-bold text-slate-900 sm:text-xl">

        {item.title}

      </h3>

      {/* Card Description */}

      <p className="mt-2 text-sm leading-relaxed text-slate-600">

        {item.description}

      </p>

    </Link>
  );
}

export default RecoveryLinkCard;
