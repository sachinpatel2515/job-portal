
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  FileText,
  X,
  LogIn,
  UserRoundPlus,
  Info,
} from "lucide-react";

function ApplyJobModal({
  job,
  isOpen,
  onClose,
}) {

  const dialogRef = useRef(null);

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }

  }, [isOpen]);

  const returnPath = `/jobs/${job.id}`;

  const loginQuery = new URLSearchParams({
    redirect: returnPath,
  }).toString();

  const registerQuery = new URLSearchParams({
    role: "jobseeker",
    redirect: returnPath,
  }).toString();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="apply-modal-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md max-h-[90dvh] overflow-y-auto rounded-3xl bg-white border border-slate-200 p-0 shadow-2xl backdrop:bg-slate-900/60 backdrop:backdrop-blur-sm"
    >

      <div className="p-6 sm:p-8">

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4">

          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">

            <FileText size={28} aria-hidden="true" />

          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close application dialog"
            className="p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 rounded-lg cursor-pointer transition-colors"
          >

            <X size={23} aria-hidden="true" />

          </button>

        </div>

        {/* Modal Title */}
        <h2
          id="apply-modal-title"
          className="text-2xl font-bold text-slate-900 mt-5"
        >
          Apply for this job
        </h2>

        <p className="text-sm text-slate-500 leading-relaxed mt-2">
          Sign in or create a job seeker account to
          continue your application.
        </p>

        {/* Selected Job */}
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4 mt-6">

          <div
            aria-hidden="true"
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${
              job.background || "bg-blue-100"
            } ${
              job.color || "text-blue-600"
            }`}
          >
            {job.initial || job.company?.charAt(0)}
          </div>

          <div className="min-w-0">

            <p className="font-semibold text-slate-900 wrap-break-word">
              {job.title}
            </p>

            <p className="text-sm text-slate-500 mt-1">
              {job.company}
            </p>

          </div>

        </div>

        {/* Authentication Links */}
        <div className="space-y-3 mt-6">

          <Link
            to={`/login?${loginQuery}`}
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl px-5 py-3.5 transition-colors"
          >

            <LogIn size={19} aria-hidden="true" />

            Sign In to Continue

          </Link>

          <Link
            to={`/register?${registerQuery}`}
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full border border-slate-300 hover:border-blue-600 hover:text-blue-600 text-slate-700 font-semibold rounded-xl px-5 py-3.5 transition-colors"
          >

            <UserRoundPlus size={19} aria-hidden="true" />

            Create Account

          </Link>

        </div>

        {/* Development Notice */}
        <div className="flex items-start gap-2 bg-blue-50 rounded-xl p-3 mt-5">

          <Info
            size={17}
            className="text-blue-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />

          <p className="text-xs text-blue-700 leading-relaxed">
            This is a sample job listing. Authentication
            and actual application submission will be
            enabled in a later development phase.
          </p>

        </div>

      </div>

    </dialog>
  );
}

export default ApplyJobModal;
