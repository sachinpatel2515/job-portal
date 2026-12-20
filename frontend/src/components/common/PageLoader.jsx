
import { LoaderCircle } from "lucide-react";

function PageLoader() {
  return (
    <div
      role="status"
      className="min-h-[60vh] flex flex-col items-center justify-center gap-4 bg-slate-50"
    >
      <LoaderCircle
        size={42}
        aria-hidden="true"
        className="text-blue-600 motion-safe:animate-spin"
      />

      <p className="text-sm font-medium text-slate-500">
        Loading page...
      </p>
    </div>
  );
}

export default PageLoader;
