
import {
  Sparkles,
  UserRound,
  Building2,
  Search,
  UsersRound,
  TrendingUp,
  BriefcaseBusiness,
} from "lucide-react";

import CTAActionCard from "./CTAActionCard";

const actions = [
  {
    id: "jobseeker",
    icon: UserRound,
    title: "For Job Seekers",
    description:
      "Take the next step in your career journey. Explore sample job opportunities, discover companies and find roles that align with your interests and professional goals.",

    buttonText: "Explore Jobs",
    buttonLink: "/jobs",

    secondaryText: "Job Seeker Registration",
    secondaryLink: "/register?role=jobseeker",
  },

  {
    id: "employer",
    icon: Building2,
    title: "For Employers",
    description:
      "Explore our developing recruitment platform, designed to help employers discover potential talent and simplify future hiring workflows.",

    buttonText: "Join as Employer",
    buttonLink: "/register?role=employer",

    secondaryText: "Explore Companies",
    secondaryLink: "/companies",
  },
];

const highlights = [
  {
    id: "opportunities",
    icon: Search,
    label: "Explore Opportunities",
  },

  {
    id: "talent",
    icon: UsersRound,
    label: "Connect with Talent",
  },

  {
    id: "future",
    icon: TrendingUp,
    label: "Build Your Future",
  },
];

function AboutCTA() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="bg-slate-50 py-12 sm:py-16 lg:py-20"
    >

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main CTA Container */}

        <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-blue-700 via-blue-800 to-indigo-900 px-4 py-12 shadow-xl shadow-blue-900/10 sm:rounded-4xl sm:px-8 sm:py-16 lg:px-16 lg:py-20">

          {/* Decorative Gradient Circles */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -right-40 h-112 w-md rounded-full bg-blue-400/30 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-40 h-112 w-md rounded-full bg-indigo-400/30 blur-3xl"
          />

          {/* Decorative Rings */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-32 hidden h-96 w-96 rounded-full border border-white/10 md:block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 hidden h-72 w-72 rounded-full border border-white/10 md:block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 hidden h-80 w-80 rounded-full border border-white/10 md:block"
          />

          {/* Decorative Briefcase */}

          <BriefcaseBusiness
            size={180}
            strokeWidth={0.8}
            aria-hidden="true"
            className="pointer-events-none absolute right-12 bottom-12 hidden rotate-12 text-white/5 lg:block"
          />

          {/* Section Content */}

          <div className="relative">

            {/* CTA Heading */}

            <div className="mx-auto max-w-3xl text-center">

              <span className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-white sm:text-sm">

                <Sparkles
                  size={16}
                  aria-hidden="true"
                  className="shrink-0"
                />

                YOUR FUTURE STARTS HERE

              </span>

              <h2
                id="about-cta-heading"
                className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl"
              >

                Ready to Take the{" "}

                <span className="text-blue-200">
                  Next Step?
                </span>

              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">

                Whether you're searching for your
                next opportunity or looking to
                build your team, your journey
                starts with JobPortal.

              </p>

            </div>

            {/* Audience Action Cards */}

            <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 lg:gap-8">

              {actions.map((action) => (
                <CTAActionCard
                  key={action.id}
                  icon={action.icon}
                  title={action.title}
                  description={action.description}
                  buttonText={action.buttonText}
                  buttonLink={action.buttonLink}
                  secondaryText={action.secondaryText}
                  secondaryLink={action.secondaryLink}
                />
              ))}

            </div>

            {/* Bottom Highlights */}

            <div className="mx-auto mt-10 max-w-5xl border-t border-white/20 pt-8 sm:mt-12">

              <ul className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:flex-wrap sm:gap-8 lg:gap-12">

                {highlights.map((highlight) => {
                  const Icon = highlight.icon;

                  return (
                    <li
                      key={highlight.id}
                      className="flex items-center gap-2.5"
                    >

                      <Icon
                        size={20}
                        aria-hidden="true"
                        className="shrink-0 text-blue-200"
                      />

                      <span className="text-sm font-medium text-blue-100">

                        {highlight.label}

                      </span>

                    </li>
                  );
                })}

              </ul>

            </div>

            {/* Development Notice */}

            <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-blue-200 sm:text-sm">

              JobPortal is currently in active
              development. Job listings and company
              profiles are illustrative, and account
              creation and recruitment services
              will be enabled in future releases.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutCTA;
