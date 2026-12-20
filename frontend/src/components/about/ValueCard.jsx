
const themes = {
  blue: {
    icon: "bg-blue-100 text-blue-600",
    hoverIcon: "group-hover:bg-blue-600",
    border: "hover:border-blue-300",
    accent: "bg-blue-600",
    glow: "bg-blue-100",
    shadow: "hover:shadow-blue-900/10",
  },

  purple: {
    icon: "bg-purple-100 text-purple-600",
    hoverIcon: "group-hover:bg-purple-600",
    border: "hover:border-purple-300",
    accent: "bg-purple-600",
    glow: "bg-purple-100",
    shadow: "hover:shadow-purple-900/10",
  },

  emerald: {
    icon: "bg-emerald-100 text-emerald-600",
    hoverIcon: "group-hover:bg-emerald-600",
    border: "hover:border-emerald-300",
    accent: "bg-emerald-600",
    glow: "bg-emerald-100",
    shadow: "hover:shadow-emerald-900/10",
  },

  cyan: {
    icon: "bg-cyan-100 text-cyan-600",
    hoverIcon: "group-hover:bg-cyan-600",
    border: "hover:border-cyan-300",
    accent: "bg-cyan-600",
    glow: "bg-cyan-100",
    shadow: "hover:shadow-cyan-900/10",
  },

  orange: {
    icon: "bg-orange-100 text-orange-600",
    hoverIcon: "group-hover:bg-orange-600",
    border: "hover:border-orange-300",
    accent: "bg-orange-600",
    glow: "bg-orange-100",
    shadow: "hover:shadow-orange-900/10",
  },

  pink: {
    icon: "bg-pink-100 text-pink-600",
    hoverIcon: "group-hover:bg-pink-600",
    border: "hover:border-pink-300",
    accent: "bg-pink-600",
    glow: "bg-pink-100",
    shadow: "hover:shadow-pink-900/10",
  },
};

function ValueCard({
  icon: Icon,
  title,
  description,
  theme = "blue",
}) {
  const colors = themes[theme] ?? themes.blue;

  return (
    <article
      className={`
        group relative isolate flex h-full
        min-w-0 flex-col overflow-hidden
        rounded-3xl border border-slate-200
        bg-white p-6 shadow-sm
        transition-[transform,box-shadow,border-color]
        duration-300
        motion-safe:hover:-translate-y-2
        motion-reduce:transition-none
        hover:shadow-xl sm:p-8
        ${colors.border}
        ${colors.shadow}
      `}
    >

      {/* Decorative Background Glow */}

      <div
        aria-hidden="true"
        className={`
          pointer-events-none absolute
          -top-16 -right-16 h-40 w-40
          rounded-full opacity-0 blur-3xl
          transition-opacity duration-300
          group-hover:opacity-70
          motion-reduce:transition-none
          ${colors.glow}
        `}
      />

      {/* Animated Top Border */}

      <div
        aria-hidden="true"
        className={`
          absolute inset-x-0 top-0 h-1
          origin-left scale-x-0
          transition-transform duration-300
          group-hover:scale-x-100
          motion-reduce:transition-none
          ${colors.accent}
        `}
      />

      {/* Value Icon */}

      <div
        className={`
          relative mb-6 flex h-16 w-16
          items-center justify-center
          rounded-2xl
          transition-[background-color,color,transform]
          duration-300
          group-hover:text-white
          motion-safe:group-hover:scale-110
          motion-reduce:transition-none
          ${colors.icon}
          ${colors.hoverIcon}
        `}
      >
        <Icon
          size={30}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>

      {/* Value Title */}

      <h3 className="relative wrap-break-word text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
        {title}
      </h3>

      {/* Value Description */}

      <p className="relative mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        {description}
      </p>

      {/* Bottom Accent */}

      <div className="mt-auto pt-6">

        <div
          aria-hidden="true"
          className={`
            h-1 w-10 rounded-full
            transition-[width] duration-300
            group-hover:w-20
            motion-reduce:transition-none
            ${colors.accent}
          `}
        />

      </div>

    </article>
  );
}

export default ValueCard;
