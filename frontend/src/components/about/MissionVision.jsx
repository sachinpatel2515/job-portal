
import {
  Target,
  Eye,
  Compass,
  Sparkles,
} from "lucide-react";

import MissionVisionCard from "./MissionVisionCard";

const missionVisionData = [
  {
    id: "mission",
    icon: Target,
    label: "WHAT WE DO",
    title: "Our Mission",
    description:
      "To simplify job discovery and recruitment through an accessible, user-friendly digital platform that helps individuals explore career opportunities and employers connect with potential talent.",

    points: [
      "Make career opportunities more accessible",
      "Simplify the job discovery process",
      "Encourage meaningful professional connections",
      "Deliver user-focused digital experiences",
    ],

    theme: "blue",
  },

  {
    id: "vision",
    icon: Eye,
    label: "WHERE WE ARE GOING",
    title: "Our Vision",
    description:
      "To build a trusted digital career ecosystem where talented individuals and employers can connect without unnecessary barriers, supported by technology and continuous innovation.",

    points: [
      "Build a connected career ecosystem",
      "Promote inclusive career opportunities",
      "Support technology-driven recruitment",
      "Encourage continuous improvement",
    ],

    theme: "purple",
  },
];

function MissionVision() {
  return (
    <section
      aria-labelledby="mission-vision-heading"
      className="relative isolate overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24"
    >

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-purple-100/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}

        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-100/70 px-4 py-2 text-xs font-bold tracking-wider text-blue-700 sm:text-sm">

            <Sparkles
              size={16}
              aria-hidden="true"
            />

            OUR PURPOSE

          </span>

          <h2
            id="mission-vision-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >

            Driven by Purpose,{" "}

            <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Inspired by Possibilities
            </span>

          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">

            A clear mission and a forward-thinking
            vision guide everything we build at
            JobPortal.

          </p>

        </div>

        {/* Mission and Vision Cards */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">

          {missionVisionData.map((item) => (
            <MissionVisionCard
              key={item.id}
              icon={item.icon}
              label={item.label}
              title={item.title}
              description={item.description}
              points={item.points}
              theme={item.theme}
            />
          ))}

        </div>

        {/* Shared Purpose Banner */}

        <div className="relative isolate mt-10 overflow-hidden rounded-3xl border border-blue-100 bg-linear-to-r from-blue-50 via-white to-indigo-50 px-5 py-8 text-center sm:mt-12 sm:px-8 sm:py-10 lg:px-12">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-indigo-200/40 blur-3xl"
          />

          <div className="relative mx-auto max-w-3xl">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 sm:h-16 sm:w-16">

              <Compass
                size={30}
                strokeWidth={1.8}
                aria-hidden="true"
              />

            </div>

            <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl lg:text-3xl">

              One Purpose.{" "}

              <span className="text-blue-600">
                Endless Possibilities.
              </span>

            </h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">

              Empowering people to move forward in
              their professional journey by building
              technology that connects talent with
              opportunity.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default MissionVision;
