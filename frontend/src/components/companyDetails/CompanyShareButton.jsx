
import { useState } from "react";

import {
  Share2,
  Copy,
  X,
} from "lucide-react";

import Toast from "../common/Toast";

import {
  shareCompany,
} from "../../utils/shareCompany";

function CompanyShareButton({ company }) {
  const [toast, setToast] = useState(null);
  const [manualUrl, setManualUrl] = useState("");
  const [isSharing, setIsSharing] = useState(false);

  async function handleShare() {
    if (isSharing) return;

    setIsSharing(true);
    setManualUrl("");
    setToast(null);

    try {
      const result = await shareCompany(company);

      if (result.status === "shared") {
        setToast({
          message: "Profile shared successfully!",
          type: "success",
        });
      }

      if (result.status === "copied") {
        setToast({
          message: "Company profile link copied!",
          type: "success",
        });
      }

      if (result.status === "manual") {
        setManualUrl(result.url);
      }

    } catch {
      setToast({
        message: "Unable to share company profile.",
        type: "error",
      });

    } finally {
      setIsSharing(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(manualUrl);

      setManualUrl("");

      setToast({
        message: "Company profile link copied!",
        type: "success",
      });

    } catch {
      setToast({
        message: "Please select and copy the link manually.",
        type: "info",
      });
    }
  }

  return (
    <div className="relative min-w-0">

      {/* Share Profile Button */}
      <button
        type="button"
        onClick={handleShare}
        disabled={isSharing}
        className="inline-flex items-center justify-center gap-2 w-full border border-slate-300 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600 font-semibold px-5 py-3.5 rounded-xl transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >

        <Share2
          size={19}
          aria-hidden="true"
        />

        {isSharing ? "Sharing..." : "Share Profile"}

      </button>

      {/* Manual Copy Fallback */}
      {manualUrl && (

        <div className="mt-3 bg-slate-50 border border-slate-200 rounded-xl p-4">

          <div className="flex items-center justify-between gap-2 mb-3">

            <p className="text-sm font-semibold text-slate-800">
              Share company link
            </p>

            <button
              type="button"
              onClick={() => setManualUrl("")}
              aria-label="Close share link"
              className="text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <X size={18} />
            </button>

          </div>

          <input
            type="text"
            value={manualUrl}
            readOnly
            aria-label="Company profile URL"
            onFocus={(event) => event.target.select()}
            className="w-full min-w-0 bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-600"
          />

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2.5 mt-3 text-sm font-medium cursor-pointer"
          >

            <Copy size={16} aria-hidden="true" />

            Copy Link

          </button>

        </div>

      )}

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  );
}

export default CompanyShareButton;
