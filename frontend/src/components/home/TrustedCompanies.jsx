
import { Link } from "react-router-dom";
import { ArrowRight, Building2 } from "lucide-react";

function TrustedCompanies() {
  const companies = [
    {
      id: 1,
      name: "Google",
      initial: "G",
      color: "text-blue-600",
    },
    {
      id: 2,
      name: "Microsoft",
      initial: "M",
      color: "text-green-600",
    },
    {
      id: 3,
      name: "Amazon",
      initial: "a",
      color: "text-orange-500",
    },
    {
      id: 4,
      name: "Infosys",
      initial: "I",
      color: "text-sky-600",
    },
    {
      id: 5,
      name: "TCS",
      initial: "T",
      color: "text-purple-600",
    },
    {
      id: 6,
      name: "Wipro",
      initial: "W",
      color: "text-indigo-600",
    },
  ];

  return (
    <section className="bg-slate-50 py-12 md:py-20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">

          <div className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm uppercase tracking-wider mb-4">
            <Building2 size={18} />
            Explore Leading Employers
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Explore{" "}
            <span className="text-blue-600">
              Top Companies
            </span>
          </h2>

          <p className="mt-4 text-slate-500 leading-relaxed">
            Discover potential employers and explore
            exciting career opportunities across
            different industries.
          </p>

        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">

          {companies.map((company) => (
            <div
              key={company.id}
              className="group bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center gap-4 min-h-36 hover:border-blue-400 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >

              {/* Company Initial */}
              <div
                className={`text-4xl font-bold ${company.color} group-hover:scale-110 transition-transform duration-300`}
              >
                {company.initial}
              </div>

              {/* Company Name */}
              <h3 className="text-sm md:text-base font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">
                {company.name}
              </h3>

            </div>
          ))}

        </div>

        {/* Explore Companies Button */}
        <div className="flex justify-center mt-10">

          <Link
            to="/companies"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300"
          >
            Explore All Companies
            <ArrowRight size={20} />
          </Link>

        </div>

      </div>

    </section>
  );
}

export default TrustedCompanies;
