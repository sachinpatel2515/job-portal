
export function getJobShareUrl(jobId) {
  return new URL(
    `/jobs/${jobId}`,
    window.location.origin
  ).href;
}

export async function shareJob(job) {

  const url = getJobShareUrl(job.id);

  const shareData = {
    title: `${job.title} | JobPortal`,
    text: `Explore the ${job.title} opportunity at ${job.company}.`,
    url,
  };

  // Native sharing
  if (typeof navigator.share === "function") {

    try {
      await navigator.share(shareData);

      return {
        status: "shared",
        url,
      };

    } catch (error) {

      // User cancelled the share dialog
      if (error.name === "AbortError") {
        return {
          status: "cancelled",
          url,
        };
      }

      // Other errors continue to clipboard fallback
    }

  }

  // Clipboard fallback
  if (typeof navigator.clipboard?.writeText === "function") {

    try {
      await navigator.clipboard.writeText(url);

      return {
        status: "copied",
        url,
      };

    } catch {
      // Continue to manual copying
    }

  }

  // Manual copy fallback
  return {
    status: "manual",
    url,
  };
}
