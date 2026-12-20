
import {
  CircleCheck,
  UsersRound,
  Lightbulb,
  Handshake,
} from "lucide-react";

import StoryIllustration from "./StoryIllustration";
import StoryHighlight from "./StoryHighlight";

const commitments = [
  "Simplifying job discovery",
  "Supporting career development",
  "Building meaningful connections",
  "Creating accessible opportunities",
];

const highlights = [
  {
    id: 1,
    icon: UsersRound,
    title: "People First",
    description:
      "Designing experiences around the needs of job seekers and employers.",
  },
  {
    id: 2,
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Using modern technology to simplify the recruitment experience.",
  },
  {
    id: 3,
    icon: Handshake,
    title: "Connection",
    description:
      "Helping talent and opportunities come together in meaningful ways.",
  },
];

function AboutStory() {
  return (
    <section
      aria-labelledby="about-story-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}

        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">

          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-xs font-bold tracking-wider text-blue-600 sm:text-sm">
            WHO WE ARE
          </span>

          <h2
            id="about-story-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            More Than Just a{" "}

            <span className="text-blue-600">
              Job Portal
            </span>

          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Building a better connection between
            talent and opportunity.
          </p>

        </div>

        {/* Story Content */}

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left Illustration */}

          <StoryIllustration />

          {/* Right Content */}

          <div className="min-w-0">

            <div
              aria-hidden="true"
              className="mb-5 h-1.5 w-16 rounded-full bg-blue-600"
            />

            <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
              Our Story
            </h3>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">

              <p>
                JobPortal began with a simple idea —
                finding the right career opportunity
                should be easier, more accessible and
                less complicated.
              </p>

              <p>
                We are developing a modern recruitment
                platform that brings job seekers and
                employers together through a simple
                and user-friendly digital experience.
              </p>

              <p>
                From exploring job listings and company
                profiles to preparing for future
                application and recruitment features,
                our focus is on making the career
                journey more efficient and meaningful.
              </p>

              <p>
                We believe that technology should
                reduce barriers, simplify processes
                and help people focus on what truly
                matters — building their future.
              </p>

            </div>

            {/* Platform Commitments */}

            <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {commitments.map((commitment) => (
                <li
                  key={commitment}
                  className="flex items-start gap-3"
                >

                  <CircleCheck
                    size={20}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-blue-600"
                  />

                  <span className="text-sm font-medium leading-relaxed text-slate-700">
                    {commitment}
                  </span>

                </li>
              ))}

            </ul>

          </div>

        </div>

        {/* Platform Highlights */}

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-3 sm:gap-6">

          {highlights.map((highlight) => (
            <StoryHighlight
              key={highlight.id}
              icon={highlight.icon}
              title={highlight.title}
              description={highlight.description}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default AboutStory;
