
import {
  Route,
  Rocket,
} from "lucide-react";

import TimelineItem from "./TimelineItem";
import JourneyStats from "./JourneyStats";

import {
  developmentJourney,
} from "../../data/developmentJourney";

function DevelopmentJourney() {
  return (
    <section
      aria-labelledby="development-journey-heading"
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

            <Route
              size={17}
              aria-hidden="true"
            />

            OUR JOURNEY

          </span>

          <h2
            id="development-journey-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >

            Building the Future of{" "}

            <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">

              Career Discovery

            </span>

          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">

            From an idea to a modern recruitment
            platform, every milestone brings us
            closer to creating a better career
            discovery experience.

          </p>

        </div>

        {/* Development Statistics */}

        <JourneyStats
          milestones={developmentJourney}
        />

        {/* Timeline Heading */}

        <div className="mx-auto mt-16 mb-12 max-w-3xl text-center sm:mt-20 lg:mt-24">

          <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">

            Our Development{" "}

            <span className="text-blue-600">
              Roadmap
            </span>

          </h3>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">

            Explore the milestones we have
            completed, the work in progress
            and our plans for the future.

          </p>

        </div>

        {/* Vertical Timeline */}

        <div className="relative">

          {/* Continuous Timeline Line */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-0 left-[1.375rem] w-0.5 -translate-x-1/2 bg-linear-to-b from-emerald-400 via-blue-300 to-slate-200 sm:left-7 lg:left-1/2"
          />

          {/* Timeline Items */}

          <ol className="relative space-y-8 sm:space-y-10 lg:space-y-12">

            {developmentJourney.map(
              (milestone, index) => (
                <TimelineItem
                  key={milestone.id}
                  milestone={milestone}
                  index={index}
                />
              )
            )}

          </ol>

          {/* Timeline End Marker */}

          <div className="relative mt-8 grid grid-cols-[2.75rem_minmax(0,1fr)] sm:grid-cols-[3.5rem_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)]">

            <div className="relative z-10 col-start-1 flex justify-center lg:col-start-2">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg ring-4 ring-white sm:h-12 sm:w-12">

                <Rocket
                  size={22}
                  aria-hidden="true"
                />

              </div>

            </div>

          </div>

        </div>

        {/* Closing Statement */}

        <div className="mx-auto mt-8 max-w-3xl text-center sm:mt-10">

          <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">

            The Journey Continues

          </h3>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">

            JobPortal is continuously evolving.
            We are committed to building new
            features, improving the experience
            and creating meaningful opportunities
            through technology.

          </p>

        </div>

      </div>

    </section>
  );
}

export default DevelopmentJourney;
