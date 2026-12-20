
import { useEffect, useId, useRef } from "react";

import {
  X,
  FileText,
} from "lucide-react";

function PolicyDialog({
  policy,
  onClose,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (policy && !dialog.open) {
      dialog.showModal();
    }

    if (!policy && dialog.open) {
      dialog.close();
    }
  }, [policy]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="
        fixed inset-0 m-auto
        w-[calc(100%-2rem)] max-w-2xl
        max-h-[85dvh] overflow-y-auto
        rounded-2xl border border-slate-200
        bg-white p-0 shadow-2xl
        backdrop:bg-slate-900/60
      "
    >
      {policy && (
        <>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <FileText
                size={24}
                className="shrink-0 text-blue-600"
                aria-hidden="true"
              />

              <h2
                id={titleId}
                className="text-lg sm:text-xl font-bold text-slate-900"
              >
                {policy.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                dialogRef.current?.close()
              }
              aria-label="Close policy dialog"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            >
              <X size={22} />
            </button>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <p className="text-xs font-medium text-amber-800">
                Development Draft — {policy.version}
              </p>
            </div>

            {policy.sections.map((section) => (
              <section key={section.title}>
                <h3 className="mb-2 font-semibold text-slate-900">
                  {section.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-600">
                  {section.description}
                </p>
              </section>
            ))}
          </div>

          <div className="border-t border-slate-200 p-5 sm:p-6">
            <button
              type="button"
              onClick={() =>
                dialogRef.current?.close()
              }
              className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}

export default PolicyDialog;
