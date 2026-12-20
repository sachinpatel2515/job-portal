
import { useId } from "react";

function CompanySection({
  title,
  icon: Icon,
  children,
  className = "",
}) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={`bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 lg:p-8 shadow-sm min-w-0 ${className}`}
    >

      {/* Section Header */}
      <div className="flex items-center gap-3 sm:gap-4 pb-5 border-b border-slate-200">

        {Icon && (
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">

            <Icon
              size={24}
              aria-hidden="true"
            />

          </div>
        )}

        <h2
          id={headingId}
          className="text-xl sm:text-2xl font-bold text-slate-900 wrap-break-word min-w-0"
        >
          {title}
        </h2>

      </div>

      {/* Section Content */}
      <div className="pt-5 sm:pt-6">
        {children}
      </div>

    </section>
  );
}

export default CompanySection;
