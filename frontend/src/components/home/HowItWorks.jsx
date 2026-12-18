
import { Link } from "react-router-dom";
import {
  UserRoundPlus,
  Search,
  FileText,
  BriefcaseBusiness,
  ArrowRight,
  Workflow,
} from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      id: 1,
      number: "01",
      title: "Create Account",
      description:
        "Register for an account and build your professional profile with your skills and qualifications.",
      icon: UserRoundPlus,
    },
    {
      id: 2,
      number: "02",
      title: "Explore Jobs",
      description:
        "Browse job opportunities and find positions that match your skills, interests, and career goals.",
      icon: Search,
    },
    {
      id: 3,
      number: "03",
      title: "Apply for Jobs",
      description:
        "Submit your application and resume to potential employers for your preferred job positions.",
      icon: FileText,
    },
    {
      id: 4,
      number: "04",
      title: "Get Hired",
      description:
        "Connect with employers, attend interviews, and take the next step in your professional career.",
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <section className="bg-white py-12 md:py-20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">

          <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold uppercase tracking-wider mb-4">

            <Workflow size={18} />

            Simple Recruitment Process

          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            How It{" "}
            <span className="text-blue-600">
              Works
            </span>
          </h2>

          <p className="mt-4 text-slate-500 leading-relaxed">
            Your dream career is just four simple steps
            away. Start your professional journey with us.
          </p>

        </div>

        {/* Steps Container */}
        <div className="relative">

          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-blue-200"
          />

          {/* Steps Grid */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.id}
                  className="group flex flex-col items-center text-center px-4"
                >

                  {/* Icon Container */}
                  <div className="relative w-24 h-24 mb-6">

                    {/* Main Icon */}
                    <div className="w-full h-full flex items-center justify-center bg-blue-50 border border-blue-100 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">

                      <Icon size={36} strokeWidth={1.8} />

                    </div>

                    {/* Step Number */}
                    <span className="absolute -top-3 -right-3 w-9 h-9 flex items-center justify-center bg-blue-600 text-white border-4 border-white rounded-full text-xs font-bold">

                      {step.number}

                    </span>

                  </div>

                  {/* Step Title */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">

                    {step.title}

                  </h3>

                  {/* Step Description */}
                  <p className="mt-3 text-sm md:text-base text-slate-500 leading-relaxed">

                    {step.description}

                  </p>

                </div>
              );
            })}

          </div>

        </div>

        {/* Call to Action */}
        <div className="flex justify-center mt-12">

          <Link
            to="/register"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >

            Get Started Now

            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />

          </Link>

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;
