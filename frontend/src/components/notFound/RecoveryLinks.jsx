
import { Compass } from "lucide-react";

import RecoveryLinkCard from "./RecoveryLinkCard";

import {
  recoveryLinks,
} from "../../data/recoveryLinks";

function RecoveryLinks() {
  return (
    <section
      aria-labelledby="recovery-links-heading"
      className="mx-auto mt-14 max-w-5xl sm:mt-16 lg:mt-20"
    >

      {/* Section Heading */}

      <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">

        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold tracking-wider text-blue-700 sm:text-sm">

          <Compass
            size={16}
            aria-hidden="true"
          />

          FIND YOUR WAY

        </span>

        <h2
          id="recovery-links-heading"
          className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
        >

          Explore Popular{" "}

          <span className="text-blue-600">
            Destinations
          </span>

        </h2>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">

          Not sure where to go next?
          Here are some useful pages to help
          you continue exploring JobPortal.

        </p>

      </div>

      {/* Navigation Cards */}

      <nav aria-label="Popular destinations">

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">

          {recoveryLinks.map((item) => (
            <li
              key={item.id}
              className="min-w-0"
            >

              <RecoveryLinkCard item={item} />

            </li>
          ))}

        </ul>

      </nav>

      {/* Development Notice */}

      <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-relaxed text-slate-500 sm:text-sm">

        JobPortal is currently in development.
        Job listings and company profiles are
        illustrative, and account services
        are not yet connected to the backend.

      </p>

    </section>
  );
}

export default RecoveryLinks;
