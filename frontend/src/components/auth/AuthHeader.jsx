
import { BriefcaseBusiness } from "lucide-react";

function AuthHeader({
  title,
  description,
  icon: Icon = BriefcaseBusiness,
}) {
  return (
    <header className="mb-8">

      {/* Header Icon */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-5">

        <Icon
          size={29}
          aria-hidden="true"
        />

      </div>

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">

        {title}

      </h1>

      {/* Description */}
      {description && (
        <p className="text-sm sm:text-base text-slate-500 leading-relaxed mt-3">

          {description}

        </p>
      )}

    </header>
  );
}

export default AuthHeader;
