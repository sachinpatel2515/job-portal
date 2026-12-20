
import { Building2 } from "lucide-react";

function CompanyBanner() {
  return (
    <div className="relative h-36 sm:h-44 lg:h-56 overflow-hidden bg-linear-to-br from-blue-600 via-blue-700 to-indigo-800">

      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-20 w-96 h-96 rounded-full border border-white/15"
      />

      <div
        aria-hidden="true"
        className="absolute -top-24 -right-12 w-80 h-80 rounded-full border border-white/15"
      />

      <div
        aria-hidden="true"
        className="absolute -top-16 -right-4 w-64 h-64 rounded-full border border-white/15"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-16 w-80 h-80 rounded-full bg-white/5"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/3 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl"
      />

      {/* Banner label */}
      <div className="relative z-10 p-5 sm:p-8">

        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-medium backdrop-blur-sm">

          <Building2
            size={16}
            aria-hidden="true"
          />

          Company Profile

        </span>

      </div>

    </div>
  );
}

export default CompanyBanner;
