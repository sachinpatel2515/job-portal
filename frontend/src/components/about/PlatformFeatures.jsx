
import {
  Layers3,
  Info,
  Sparkles,
} from "lucide-react";

import AudienceCard from "./AudienceCard";
import PlatformFeatureCard from "./PlatformFeatureCard";

import {
  audienceBenefits,
  platformFeatures,
} from "../../data/platformFeatures";

function PlatformFeatures() {
  return (
    <section
      aria-labelledby="platform-features-heading"
      className="relative isolate overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24"
    >

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-purple-100/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}

        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-100/70 px-4 py-2 text-xs font-bold tracking-wider text-blue-700 sm:text-sm">

            <Layers3
              size={17}
              aria-hidden="true"
            />

            WHAT WE OFFER

          </span>

          <h2
            id="platform-features-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >

            Everything You Need to{" "}

            <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Move Forward
            </span>

          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">

            A modern platform designed around
            the needs of job seekers and
            employers, with tools for career
            discovery and future recruitment
            workflows.

          </p>

        </div>

        {/* Audience Benefits */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">

          {audienceBenefits.map((audience) => (
            <AudienceCard
              key={audience.id}
              icon={audience.icon}
              label={audience.label}
              title={audience.title}
              description={audience.description}
              benefits={audience.benefits}
              buttonText={audience.buttonText}
              buttonLink={audience.buttonLink}
              theme={audience.theme}
            />
          ))}

        </div>

        {/* Platform Features Heading */}

        <div className="mx-auto mt-16 mb-10 max-w-3xl text-center sm:mt-20 lg:mt-24">

          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">

            <Sparkles
              size={24}
              aria-hidden="true"
            />

          </div>

          <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">

            Explore Our{" "}

            <span className="text-blue-600">
              Platform Features
            </span>

          </h3>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">

            Discover the tools available today
            and the features we are preparing
            for future releases.

          </p>

        </div>

        {/* Platform Features Grid */}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {platformFeatures.map((feature) => (
            <PlatformFeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}

        </div>

        {/* Development Status Notice */}

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:mt-12 sm:p-6">

          <Info
            size={22}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-blue-600"
          />

          <div className="min-w-0">

            <h3 className="font-bold text-blue-900">
              A Platform in Active Development
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-blue-800 sm:text-base">

              JobPortal currently provides a
              frontend demonstration with sample
              job listings and company profiles.
              Account authentication, live job
              applications, employer tools and
              personalized dashboards will be
              connected during upcoming backend
              development phases.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default PlatformFeatures;
