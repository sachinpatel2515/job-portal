
import ErrorHeader from "../components/notFound/ErrorHeader";
import ErrorActions from "../components/notFound/ErrorActions";
import ErrorIllustration from "../components/notFound/ErrorIllustration";
import RecoverySearch from "../components/notFound/RecoverySearch";
import RecoveryLinks from "../components/notFound/RecoveryLinks";

function NotFound() {
  return (
    <main
      aria-labelledby="not-found-heading"
      aria-describedby="not-found-description"
      className="relative isolate flex min-h-[calc(100dvh-80px)] min-w-0 items-center justify-center overflow-x-clip bg-linear-to-br from-blue-50 via-white to-indigo-50 py-12 sm:py-16 lg:py-20"
    >

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl"
      />

      {/* Main Container */}

      <div className="relative mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-4xl text-center">

          {/* Animated Error Illustration */}

          <ErrorIllustration />

          {/* Error Content */}

          <ErrorHeader />

          {/* Primary Recovery Actions */}

          <ErrorActions />

          {/* Supporting Message */}

          <p className="mt-8 text-sm leading-relaxed text-slate-600">

            Check the URL or return to the
            homepage to continue exploring
            JobPortal.

          </p>

          {/* Job Search Recovery */}

          <RecoverySearch />

        </div>

        {/* Popular Navigation Destinations */}

        <RecoveryLinks />

      </div>

    </main>
  );
}

export default NotFound;
