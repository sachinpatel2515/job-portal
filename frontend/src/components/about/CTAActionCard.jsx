
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function CTAActionCard({
  icon: Icon,
  title,
  description,
  buttonText,
  buttonLink,
  secondaryText,
  secondaryLink,
}) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-white/40 hover:bg-white/15 motion-reduce:transition-none sm:p-8">

      {/* Card Icon */}

      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white transition-transform duration-300 motion-safe:group-hover:scale-110 motion-reduce:transition-none">

        <Icon
          size={32}
          strokeWidth={1.8}
          aria-hidden="true"
        />

      </div>

      {/* Card Heading */}

      <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">

        {title}

      </h3>

      {/* Description */}

      <p className="mt-4 text-sm leading-relaxed text-blue-100 sm:text-base">

        {description}

      </p>

      {/* Action Buttons */}

      <div className="mt-auto pt-7">

        <Link
          to={buttonLink}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-center font-bold text-blue-700 shadow-lg transition-colors hover:bg-blue-50 focus-visible:outline-white sm:w-auto"
        >

          {buttonText}

          <ArrowRight
            size={19}
            aria-hidden="true"
            className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
          />

        </Link>

        {secondaryText && secondaryLink && (
          <div className="mt-4">

            <Link
              to={secondaryLink}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-100 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-white"
            >

              {secondaryText}

              <ArrowRight
                size={15}
                aria-hidden="true"
              />

            </Link>

          </div>
        )}

      </div>

    </article>
  );
}

export default CTAActionCard;
