
import { HeartHandshake } from "lucide-react";

import ValueCard from "./ValueCard";

import {
  coreValues,
} from "../../data/coreValues";

function CoreValues() {
  return (
    <section
      aria-labelledby="core-values-heading"
      className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-50 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}

        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold tracking-wider text-blue-600 sm:text-sm">

            <HeartHandshake
              size={17}
              aria-hidden="true"
            />

            WHAT WE BELIEVE

          </span>

          <h2
            id="core-values-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >

            Our Core{" "}

            <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Values
            </span>

          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">

            The principles that shape our platform,
            guide our decisions and define our
            commitment to job seekers and employers.

          </p>

        </div>

        {/* Core Values Grid */}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {coreValues.map((value) => (
            <ValueCard
              key={value.id}
              icon={value.icon}
              title={value.title}
              description={value.description}
              theme={value.theme}
            />
          ))}

        </div>

        {/* Closing Statement */}

        <div className="mx-auto mt-12 max-w-3xl text-center sm:mt-16">

          <div
            aria-hidden="true"
            className="mx-auto mb-5 h-1 w-16 rounded-full bg-linear-to-r from-blue-600 to-indigo-600"
          />

          <p className="text-base font-medium leading-relaxed text-slate-600 sm:text-lg">

            These values are the foundation of
            everything we aim to build at{" "}

            <span className="font-bold text-blue-600">
              JobPortal.
            </span>

          </p>

        </div>

      </div>

    </section>
  );
}

export default CoreValues;
