
export function getCompanyShareUrl(
  slug,
  origin = window.location.origin
) {
  if (
    typeof slug !== "string" ||
    !slug.trim()
  ) {
    throw new Error("Invalid company slug");
  }

  return new URL(
    `/companies/${encodeURIComponent(slug.trim())}`,
    origin
  ).href;
}

export async function shareCompany(company) {
  const url = getCompanyShareUrl(company.slug);

  const shareData = {
    title: `${company.name} | JobPortal`,
    text: `Explore ${company.name} on JobPortal.`,
    url,
  };

  // Native device sharing
  if (typeof navigator.share === "function") {
    try {
      await navigator.share(shareData);

      return {
        status: "shared",
        url,
      };

    } catch (error) {
      if (error?.name === "AbortError") {
        return {
          status: "cancelled",
          url,
        };
      }
    }
  }

  // Clipboard fallback
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);

      return {
        status: "copied",
        url,
      };

    } catch {
      // Continue to manual copy fallback
    }
  }

  // Manual copy fallback
  return {
    status: "manual",
    url,
  };
}
