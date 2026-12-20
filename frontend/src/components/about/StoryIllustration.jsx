
import {
  BriefcaseBusiness,
  UserRound,
  Building2,
  TrendingUp,
  CircleCheck,
  Sparkles,
} from "lucide-react";

const storyItems = [
  {
    id: 1,
    icon: UserRound,
    title: "Job Seekers",
    description: "Discover career opportunities",
    color: "text-blue-600",
    background: "bg-blue-100",
  },
  {
    id: 2,
    icon: Building2,
    title: "Employers",
    description: "Connect with potential talent",
    color: "text-purple-600",
    background: "bg-purple-100",
  },
  {
    id: 3,
    icon: TrendingUp,
    title: "Career Growth",
    description: "Build a meaningful future",
    color: "text-emerald-600",
    background: "bg-emerald-100",
  },
];

function StoryIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative isolate overflow-hidden rounded-3xl border border-blue-100 bg-linear-to-br from-blue-50 via-indigo-50 to-white p-4 sm:p-8 lg:p-10"
    >

      {/* Decorative Background */}

      <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-blue-200/50 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-200/40 blur-3xl" />

      {/* Illustration Container */}

      <div className="relative mx-auto max-w-md rounded-2xl border border-white bg-white/80 p-4 shadow-xl shadow-blue-900/5 backdrop-blur-sm sm:p-6">

        {/* Platform Header */}

        <div className="flex items-center gap-3 border-b border-slate-200 pb-5">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 sm:h-14 sm:w-14">

            <BriefcaseBusiness size={27} />

          </div>

          <div className="min-w-0 flex-1">

            <p className="text-lg font-bold text-slate-900 sm:text-xl">
              JobPortal
            </p>

            <p className="text-xs text-slate-500 sm:text-sm">
              Connecting opportunities
            </p>

          </div>

          <Sparkles
            size={20}
            className="hidden shrink-0 text-blue-500 sm:block"
          />

        </div>

        {/* Platform Connections */}

        <div className="mt-6 space-y-4">

          {storyItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-sm sm:p-4"
              >

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${item.background} ${item.color}`}
                >
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">

                  <p className="wrap-break-word text-sm font-semibold text-slate-900 sm:text-base">
                    {item.title}
                  </p>

                  <p className="mt-1 wrap-break-word text-xs leading-relaxed text-slate-500 sm:text-sm">
                    {item.description}
                  </p>

                </div>

                <CircleCheck
                  size={19}
                  className={`shrink-0 ${item.color}`}
                />

              </div>
            );
          })}

        </div>

        {/* Illustration Footer */}

        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-center">

          <p className="text-xs font-semibold leading-relaxed text-blue-700 sm:text-sm">
            Talent + Opportunity = Possibilities
          </p>

        </div>

      </div>

    </div>
  );
}

export default StoryIllustration;
