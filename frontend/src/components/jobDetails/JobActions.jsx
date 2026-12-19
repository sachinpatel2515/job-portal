
import { useState, useCallback } from "react";

import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Share2,
  LoaderCircle,
  Link2,
  X,
} from "lucide-react";

import { Link } from "react-router-dom";

import useSavedJobs from "../../hooks/useSavedJobs";

import { shareJob } from "../../utils/shareJob";

import Toast from "../common/Toast";
import ApplyJobModal from "./ApplyJobModal";

function JobActions({ job }) {

  // Shared saved jobs state
  const {
    isJobSaved,
    toggleSaveJob,
  } = useSavedJobs();

  const isSaved = isJobSaved(job.id);

  // Local component state
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  const [isSharing, setIsSharing] = useState(false);

  const [manualShareUrl, setManualShareUrl] = useState("");

  const [toast, setToast] = useState(null);

  // Close notification
  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  // Close application dialog
  const closeApplyModal = useCallback(() => {
    setIsApplyOpen(false);
  }, []);

  // Save or remove job
  const handleToggleSave = () => {

    toggleSaveJob(job.id);

    setToast({
      type: "success",
      message: isSaved
        ? "Job removed from saved jobs."
        : "Job added to saved jobs.",
    });

  };

  // Share job
  const handleShare = async () => {

    if (isSharing) return;

    setIsSharing(true);
    setManualShareUrl("");

    try {

      const result = await shareJob(job);

      switch (result.status) {

        case "shared":
          setToast({
            type: "success",
            message: "Job sharing completed.",
          });
          break;

        case "copied":
          setToast({
            type: "success",
            message: "Job link copied successfully.",
          });
          break;

        case "cancelled":
          break;

        case "manual":
          setManualShareUrl(result.url);

          setToast({
            type: "info",
            message: "Copy the job link manually below.",
          });
          break;

        default:
          break;

      }

    } catch {

      setToast({
        type: "error",
        message: "Unable to share this job. Please try again.",
      });

    } finally {

      setIsSharing(false);

    }

  };

  return (
    <>

      {/* Main Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">

        {/* Apply Now */}
        <button
          type="button"
          onClick={() => setIsApplyOpen(true)}
          className="group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3.5 rounded-xl cursor-pointer transition-colors duration-300"
        >

          Apply Now

          <ArrowRight
            size={19}
            className="group-hover:translate-x-1 transition-transform"
            aria-hidden="true"
          />

        </button>

        {/* Save Job */}
        <button
          type="button"
          onClick={handleToggleSave}
          aria-pressed={isSaved}
          aria-label={`Save job: ${job.title}`}
          title={isSaved ? "Remove saved job" : "Save job"}
          className={`flex items-center justify-center gap-2 border font-semibold px-6 py-3.5 rounded-xl cursor-pointer transition-colors duration-300 ${
            isSaved
              ? "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
              : "border-slate-300 text-slate-700 hover:border-blue-600 hover:text-blue-600"
          }`}
        >

          {isSaved ? (
            <BookmarkCheck
              size={19}
              aria-hidden="true"
            />
          ) : (
            <Bookmark
              size={19}
              aria-hidden="true"
            />
          )}

          {isSaved ? "Saved" : "Save Job"}

        </button>

        {/* Share Job */}
        <button
          type="button"
          onClick={handleShare}
          disabled={isSharing}
          aria-busy={isSharing}
          className="flex items-center justify-center gap-2 border border-slate-300 hover:border-blue-600 hover:text-blue-600 text-slate-700 font-semibold px-6 py-3.5 rounded-xl cursor-pointer transition-colors duration-300 disabled:opacity-60"
        >

          {isSharing ? (
            <LoaderCircle
              size={19}
              className="motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Share2
              size={19}
              aria-hidden="true"
            />
          )}

          {isSharing ? "Sharing..." : "Share"}

        </button>

      </div>

      {/* Saved Job Confirmation */}
      {isSaved && (

        <div className="flex flex-wrap items-center gap-2 text-sm text-blue-700 mt-4">

          <BookmarkCheck
            size={17}
            aria-hidden="true"
          />

          <span>This job is in your saved jobs.</span>

          <Link
            to="/saved-jobs"
            className="font-semibold underline underline-offset-4 hover:text-blue-800"
          >
            View Saved Jobs
          </Link>

        </div>

      )}

      {/* Manual Share Fallback */}
      {manualShareUrl && (

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-5">

          <div className="flex items-center justify-between gap-3 mb-3">

            <label
              htmlFor="job-share-url"
              className="flex items-center gap-2 text-sm font-semibold text-slate-700"
            >

              <Link2 size={18} aria-hidden="true" />

              Copy Job Link

            </label>

            <button
              type="button"
              onClick={() => setManualShareUrl("")}
              aria-label="Close share link"
              className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
            >

              <X size={18} aria-hidden="true" />

            </button>

          </div>

          <input
            id="job-share-url"
            type="url"
            value={manualShareUrl}
            readOnly
            onFocus={(event) => event.target.select()}
            className="w-full min-w-0 bg-white border border-slate-300 rounded-lg px-3 py-3 text-sm text-slate-600"
          />

          <p className="text-xs text-slate-500 mt-2">
            Select and copy the link to share this job.
          </p>

        </div>

      )}

      {/* Application Modal */}
      <ApplyJobModal
        job={job}
        isOpen={isApplyOpen}
        onClose={closeApplyModal}
      />

      {/* Toast Notification */}
      {toast && (

        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />

      )}

    </>
  );
}

export default JobActions;
