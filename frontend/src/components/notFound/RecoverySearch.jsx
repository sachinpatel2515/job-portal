
import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  Search,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

import {
  popularSearches,
} from "../../data/recoveryLinks";

import {
  buildJobSearchPath,
} from "../../utils/buildJobSearchPath";

function RecoverySearch() {
  const [keyword, setKeyword] = useState("");

  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    navigate(buildJobSearchPath(keyword));
  }

  return (
    <section
      aria-labelledby="recovery-search-heading"
      className="mx-auto mt-12 max-w-3xl rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:mt-16 sm:p-8 lg:p-10"
    >

      {/* Search Icon */}

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">

        <Search
          size={27}
          aria-hidden="true"
        />

      </div>

      {/* Section Heading */}

      <h2
        id="recovery-search-heading"
        className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
      >

        Looking for a Job Instead?

      </h2>

      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">

        Find your way back to career
        opportunities by searching for a job
        title, skill or company.

      </p>

      {/* Search Form */}

      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Find jobs from error page"
        className="mt-7 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-2 sm:flex-row"
      >

        {/* Search Input */}

        <div className="relative min-w-0 flex-1">

          <label
            htmlFor="recovery-job-search"
            className="sr-only"
          >

            Job title, skill or company

          </label>

          <Search
            size={20}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
          />

          <input
            id="recovery-job-search"
            name="keyword"
            type="search"
            value={keyword}
            onChange={(event) =>
              setKeyword(event.target.value)
            }
            placeholder="Job title, skill or company"
            maxLength={150}
            autoComplete="off"
            className="min-h-12 w-full min-w-0 rounded-xl border border-transparent bg-white py-3 pr-4 pl-12 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-300 sm:text-base"
          />

        </div>

        {/* Search Button */}

        <button
          type="submit"
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
        >

          Search Jobs

          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
          />

        </button>

      </form>

      {/* Popular Searches */}

      <div className="mt-6">

        <div className="flex items-center justify-center gap-2">

          <TrendingUp
            size={17}
            aria-hidden="true"
            className="text-blue-600"
          />

          <h3 className="text-sm font-semibold text-slate-700">

            Popular Searches

          </h3>

        </div>

        <ul className="mt-4 flex flex-wrap justify-center gap-2">

          {popularSearches.map((search) => (
            <li key={search}>

              <Link
                to={buildJobSearchPath(search)}
                className="inline-flex min-h-9 items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-100 sm:text-sm"
              >

                {search}

              </Link>

            </li>
          ))}

        </ul>

      </div>

    </section>
  );
}

export default RecoverySearch;
