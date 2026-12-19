
import { useId } from "react";

function DetailSection({
  title,
  icon: Icon,
  children,
  className = "",
}) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={`py-6 sm:py-8 ${className}`}
    >

      {/* Section Heading */}
      <div className="flex items-center gap-3 mb-5">

        {Icon && (
          <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">

            <Icon
              size={23}
              aria-hidden="true"
            />

          </div>
        )}

        <h2
          id={headingId}
          className="text-xl sm:text-2xl font-bold text-slate-900 wrap-break-word"
        >
          {title}
        </h2>

      </div>

      {/* Section Content */}
      <div className="min-w-0">
        {children}
      </div>

    </section>
  );
}

export default DetailSection;
