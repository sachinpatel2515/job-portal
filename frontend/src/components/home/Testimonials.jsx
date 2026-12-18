
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
} from "lucide-react";

import TestimonialCard from "./TestimonialCard";
import { testimonials } from "../../data/testimonials";

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = testimonials.length;

  // Next testimonial
  const handleNext = () => {
    setActiveIndex((previous) =>
      (previous + 1) % total
    );
  };

  // Previous testimonial
  const handlePrevious = () => {
    setActiveIndex((previous) =>
      (previous - 1 + total) % total
    );
  };

  // Select three consecutive testimonials
  const visibleTestimonials = Array.from(
    { length: 3 },
    (_, index) =>
      testimonials[(activeIndex + index) % total]
  );

  return (
    <section
      aria-label="Sample testimonials"
      className="bg-white py-12 md:py-20"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">

          <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold uppercase tracking-wider mb-4">

            <MessageSquareQuote size={18} />

            Job Seeker Experiences

          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">

            What Our{" "}

            <span className="text-blue-600">
              Users Say
            </span>

          </h2>

          <p className="mt-4 text-slate-500 leading-relaxed">
            A preview of the experience we aim to
            provide to our job seeker community.
          </p>

        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {visibleTestimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={
                index === 0
                  ? "block"
                  : index === 1
                  ? "hidden md:block"
                  : "hidden lg:block"
              }
            >

              <TestimonialCard
                testimonial={testimonial}
              />

            </div>
          ))}

        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-4 mt-10">

          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrevious}
            aria-label="Previous testimonial"
            className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors cursor-pointer"
          >

            <ChevronLeft size={22} />

          </button>

          {/* Pagination Indicators */}
          <div className="flex items-center gap-1">

            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className="p-2 cursor-pointer"
              >

                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-6 bg-blue-600"
                      : "w-2.5 bg-slate-300 hover:bg-blue-400"
                  }`}
                />

              </button>
            ))}

          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors cursor-pointer"
          >

            <ChevronRight size={22} />

          </button>

        </div>

        {/* Carousel Status */}
        <p
          aria-live="polite"
          className="text-center text-sm text-slate-400 mt-4"
        >
          Starting at testimonial {activeIndex + 1} of {total}
        </p>

      </div>

    </section>
  );
}

export default Testimonials;
