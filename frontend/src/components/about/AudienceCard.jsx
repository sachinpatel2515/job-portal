
import { Link } from "react-router-dom";

import {
  ArrowRight,
  CircleCheck,
} from "lucide-react";

const themes = {
  blue: {
    background:
      "from-blue-50 via-white to-blue-50",
    border: "border-blue-200",
    icon: "bg-blue-600 text-white",
    text: "text-blue-600",
    button: "bg-blue-600 hover:bg-blue-700",
    glow: "bg-blue-200/50",
    shadow: "shadow-blue-600/20",
  },

  purple: {
    background:
      "from-purple-50 via-white to-indigo-50",
    border: "border-purple-200",
    icon: "bg-purple-600 text-white",
    text: "text-purple-600",
    button:
      "bg-purple-600 hover:bg-purple-700",
    glow: "bg-purple-200/50",
    shadow: "shadow-purple-600/20",
  },
};

function AudienceCard({
  icon: Icon,
  label,
  title,
  description,
  benefits = [],
  buttonText,
  buttonLink,
  theme = "blue",
}) {
  const colors = themes[theme] ?? themes.blue;

  return (
    <article
      className={`
        relative isolate flex h-full min-w-0
        flex-col overflow-hidden rounded-3xl
        border bg-linear-to-br p-6
        shadow-sm sm:p-8 lg:p-10
        ${colors.background}
        ${colors.border}
      `}
    >

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className={`
          pointer-events-none absolute
          -top-20 -right-20 h-64 w-64
          rounded-full blur-3xl
          ${colors.glow}
        `}
      />

      {/* Card Content */}

      <div className="relative flex flex-1 flex-col">

        <div
          className={`
            mb-6 flex h-16 w-16
            items-center justify-center
            rounded-2xl shadow-lg
            ${colors.icon}
            ${colors.shadow}
          `}
        >
          <Icon
            size={32}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        <span
          className={`
            text-xs font-bold tracking-widest
            sm:text-sm ${colors.text}
          `}
        >
          {label}
        </span>

        <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h3>

        <p className="mt-4 text-base leading-relaxed text-slate-600">
          {description}
        </p>

        {/* Benefits */}

        <ul className="mt-7 space-y-4">

          {benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-3"
            >
              <CircleCheck
                size={21}
                aria-hidden="true"
                className={`
                  mt-0.5 shrink-0
                  ${colors.text}
                `}
              />

              <span className="text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
                {benefit}
              </span>

            </li>
          ))}

        </ul>

        {/* Action Button */}

        <div className="mt-auto pt-8">

          <Link
            to={buttonLink}
            className={`
              inline-flex w-full items-center
              justify-center gap-2 rounded-xl
              px-6 py-3.5 font-semibold
              text-white shadow-lg
              transition-colors sm:w-auto
              ${colors.button}
              ${colors.shadow}
            `}
          >

            {buttonText}

            <ArrowRight
              size={19}
              aria-hidden="true"
            />

          </Link>

        </div>

      </div>

    </article>
  );
}

export default AudienceCard;
