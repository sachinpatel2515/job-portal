
import { Link } from "react-router-dom";

import {
  ArrowRight,
  CircleCheck,
  Clock3,
} from "lucide-react";

function PlatformFeatureCard({ feature }) {
  const Icon = feature.icon;

  const isAvailable =
    feature.status === "available";

  return (
    <article className="group relative flex h-full min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:border-blue-300 hover:shadow-lg motion-safe:hover:-translate-y-1 motion-reduce:transition-none">

      {/* Feature Icon */}

      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">

        <Icon
          size={27}
          strokeWidth={1.8}
          aria-hidden="true"
        />

      </div>

      {/* Feature Status */}

      <div className="mb-3">

        {isAvailable ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">

            <CircleCheck
              size={13}
              aria-hidden="true"
            />

            Frontend Available

          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">

            <Clock3
              size={13}
              aria-hidden="true"
            />

            Planned Feature

          </span>
        )}

      </div>

      {/* Feature Content */}

      <h3 className="wrap-break-word text-xl font-bold text-slate-900">
        {feature.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
        {feature.description}
      </p>

      {/* Feature Link */}

      <div className="mt-auto pt-6">

        {isAvailable && feature.link ? (
          <Link
            to={feature.link}
            aria-label={`Explore ${feature.title}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800"
          >

            Explore Feature

            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
            />

          </Link>
        ) : (
          <span className="text-sm font-medium text-slate-500">
            Coming in a future update
          </span>
        )}

      </div>

    </article>
  );
}

export default PlatformFeatureCard;
