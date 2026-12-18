
import { Link } from "react-router-dom";
import {
  CodeXml,
  Palette,
  Megaphone,
  Wallet,
  BrainCircuit,
  Users,
  Headset,
  GraduationCap,
  ArrowUpRight,
  ArrowRight,
  LayoutGrid,
} from "lucide-react";

function JobCategories() {
  const categories = [
    {
      id: 1,
      name: "Software Development",
      slug: "software-development",
      icon: CodeXml,
      color: "text-blue-600",
      background: "bg-blue-100",
    },
    {
      id: 2,
      name: "Design & Creative",
      slug: "design-creative",
      icon: Palette,
      color: "text-purple-600",
      background: "bg-purple-100",
    },
    {
      id: 3,
      name: "Sales & Marketing",
      slug: "sales-marketing",
      icon: Megaphone,
      color: "text-orange-600",
      background: "bg-orange-100",
    },
    {
      id: 4,
      name: "Finance & Accounting",
      slug: "finance-accounting",
      icon: Wallet,
      color: "text-green-600",
      background: "bg-green-100",
    },
    {
      id: 5,
      name: "Data Science & AI",
      slug: "data-science-ai",
      icon: BrainCircuit,
      color: "text-indigo-600",
      background: "bg-indigo-100",
    },
    {
      id: 6,
      name: "Human Resources",
      slug: "human-resources",
      icon: Users,
      color: "text-pink-600",
      background: "bg-pink-100",
    },
    {
      id: 7,
      name: "Customer Support",
      slug: "customer-support",
      icon: Headset,
      color: "text-cyan-600",
      background: "bg-cyan-100",
    },
    {
      id: 8,
      name: "Education & Training",
      slug: "education-training",
      icon: GraduationCap,
      color: "text-yellow-600",
      background: "bg-yellow-100",
    },
  ];

  return (
    <section className="bg-white py-12 md:py-20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">

          <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold uppercase tracking-wider mb-4">
            <LayoutGrid size={18} />
            Explore Career Opportunities
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Popular Job{" "}
            <span className="text-blue-600">
              Categories
            </span>
          </h2>

          <p className="mt-4 text-slate-500 leading-relaxed">
            Find the right career opportunity in your
            preferred industry and take the next step
            towards your professional goals.
          </p>

        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.id}
                to={`/jobs?category=${category.slug}`}
                className="group flex flex-col bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >

                {/* Category Icon */}
                <div
                  className={`w-14 h-14 flex items-center justify-center rounded-xl ${category.background} ${category.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={28} />
                </div>

                {/* Category Name */}
                <h3 className="mt-5 text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>

                {/* Category Description */}
                <div className="flex items-center justify-between gap-2 mt-auto pt-3">

                  <span className="text-sm text-slate-500">
                    Explore opportunities
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                  />

                </div>

              </Link>
            );
          })}

        </div>

        {/* Browse All Jobs Button */}
        <div className="flex justify-center mt-10">

          <Link
            to="/jobs"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Browse All Jobs
            <ArrowRight size={20} />
          </Link>

        </div>

      </div>

    </section>
  );
}

export default JobCategories;
