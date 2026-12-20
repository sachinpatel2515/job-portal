
import {
  Target,
  Eye,
} from "lucide-react";

import CompanySection from "./CompanySection";

function MissionVision({ company }) {
  const cards = [
    {
      id: 1,
      title: "Our Mission",
      description: company.mission,
      icon: Target,
      background: "bg-blue-50",
      border: "border-blue-100",
      iconBackground: "bg-blue-100",
      color: "text-blue-600",
    },
    {
      id: 2,
      title: "Our Vision",
      description: company.vision,
      icon: Eye,
      background: "bg-indigo-50",
      border: "border-indigo-100",
      iconBackground: "bg-indigo-100",
      color: "text-indigo-600",
    },
  ];

  return (
    <CompanySection
      title="Mission & Vision"
      icon={Target}
    >

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <article
              key={card.id}
              className={`group h-full min-w-0 rounded-2xl border p-5 sm:p-6 transition-shadow duration-300 hover:shadow-md ${card.background} ${card.border}`}
            >

              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${card.iconBackground} ${card.color}`}
              >

                <Icon
                  size={28}
                  aria-hidden="true"
                />

              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-5">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3 wrap-break-word">

                {card.description ||
                  "Information is not available."}

              </p>

            </article>
          );
        })}

      </div>

    </CompanySection>
  );
}

export default MissionVision;
