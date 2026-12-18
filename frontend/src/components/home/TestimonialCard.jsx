
import { Quote, Star } from "lucide-react";

function TestimonialCard({ testimonial }) {
  return (
    <article className="group flex flex-col h-full bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 hover:border-blue-300 hover:shadow-lg transition-all duration-300">

      {/* Quote and Rating */}
      <div className="flex items-center justify-between gap-3">

        <Quote
          size={36}
          className="text-blue-300"
        />

        <div
          className="flex items-center gap-1"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >

          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              size={17}
              aria-hidden="true"
              className={
                index < testimonial.rating
                  ? "text-amber-400 fill-amber-400"
                  : "text-slate-300"
              }
            />
          ))}

        </div>

      </div>

      {/* Review */}
      <p className="mt-6 mb-8 text-slate-600 leading-relaxed italic">

        "{testimonial.review}"

      </p>

      {/* User Information */}
      <div className="mt-auto pt-5 border-t border-slate-200">

        <div className="flex items-center gap-4">

          {/* User Avatar */}
          <div
            className={`w-14 h-14 shrink-0 flex items-center justify-center rounded-full text-lg font-bold ${testimonial.background} ${testimonial.color}`}
          >

            {testimonial.initial}

          </div>

          {/* Name and Profession */}
          <div>

            <h3 className="font-bold text-slate-900">
              {testimonial.name}
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              {testimonial.role}
            </p>

          </div>

        </div>

        <p className="mt-4 text-xs text-slate-500">
          Illustrative testimonial
        </p>

      </div>

    </article>
  );
}

export default TestimonialCard;
