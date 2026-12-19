
// Normalize text for case-insensitive searching
const normalize = (value) => {
  return String(value ?? "")
    .trim()
    .toLowerCase();
};

// Match selected checkbox values
const matchesSelected = (selected, value) => {
  return (
    selected.length === 0 ||
    selected.some(
      (item) => normalize(item) === normalize(value)
    )
  );
};

// Match selected salary ranges
const matchesSalaryRange = (job, selectedRanges) => {
  if (selectedRanges.length === 0) {
    return true;
  }

  const {
    salaryMin,
    salaryMax,
    salaryPeriod,
  } = job;

  return selectedRanges.some((range) => {
    if (range === "stipend") {
      return salaryPeriod === "month";
    }

    if (salaryPeriod !== "year") {
      return false;
    }

    if (
      !Number.isFinite(salaryMin) ||
      !Number.isFinite(salaryMax) ||
      salaryMin > salaryMax
    ) {
      return false;
    }

    switch (range) {
      case "below-5":
        return salaryMin < 500000;

      case "5-10":
        return (
          salaryMin <= 1000000 &&
          salaryMax >= 500000
        );

      case "above-10":
        return salaryMax > 1000000;

      default:
        return false;
    }
  });
};

// Main job filtering function
export function filterJobs(
  jobs,
  {
    keyword = "",
    location = "",
    type = [],
    category = [],
    city = [],
    experience = [],
    salary = [],
  } = {}
) {
  const searchKeyword = normalize(keyword);

  const searchLocation = normalize(location);

  const searchWords = searchKeyword
    .split(/\s+/)
    .filter(Boolean);

  return jobs.filter((job) => {

    // Combine all searchable job information
    const searchText = normalize(
      [
        job.title,
        job.company,
        job.description,
        job.category?.replace(/-/g, " "),
        job.type,
        job.experience,
        job.location,
        ...(job.skills || []),
      ].join(" ")
    );

    // Match all entered keywords
    const matchesKeyword = searchWords.every(
      (word) => searchText.includes(word)
    );

    // Match location
    const matchesLocation = normalize(
      job.location
    ).includes(searchLocation);

    // Match sidebar filters
    const matchesType = matchesSelected(
      type,
      job.type
    );

    const matchesCategory = matchesSelected(
      category,
      job.category
    );

    const matchesCity = matchesSelected(
      city,
      job.location
    );

    const matchesExperience = matchesSelected(
      experience,
      job.experience
    );

    const matchesSalary = matchesSalaryRange(
      job,
      salary
    );

    // Return only matching jobs
    return (
      matchesKeyword &&
      matchesLocation &&
      matchesType &&
      matchesCategory &&
      matchesCity &&
      matchesExperience &&
      matchesSalary
    );
  });
}
