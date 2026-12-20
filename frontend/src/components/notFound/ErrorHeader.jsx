
import { CircleAlert } from "lucide-react";

function ErrorHeader() {
  return (
    <div className="mx-auto max-w-2xl text-center">

      <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold tracking-wider text-blue-700 sm:text-sm">

        <CircleAlert
          size={16}
          aria-hidden="true"
          className="shrink-0"
        />

        ERROR 404 — PAGE NOT FOUND

      </span>

      <h1
        id="not-found-heading"
        className="mt-6 wrap-break-word text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
      >

        Oops! You've{" "}

        <span className="text-blue-700">

          Lost Your Way.

        </span>

      </h1>

      <p
        id="not-found-description"
        className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
      >

        The page you're looking for might have
        been moved, removed or never existed.

        Don't worry — there are still plenty
        of opportunities to explore.

      </p>

    </div>
  );
}

export default ErrorHeader;
