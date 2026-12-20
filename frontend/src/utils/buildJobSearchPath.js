
export function buildJobSearchPath(keyword = "") {
  const normalizedKeyword =
    typeof keyword === "string"
      ? keyword.trim()
      : "";

  if (!normalizedKeyword) {
    return "/jobs";
  }

  const searchParams = new URLSearchParams({
    keyword: normalizedKeyword,
  });

  return `/jobs?${searchParams.toString()}`;
}
