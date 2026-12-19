
export const sortOptions = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Salary: High to Low", value: "salary-high" },
  { label: "Salary: Low to High", value: "salary-low" },
  { label: "Job Title: A-Z", value: "title-asc" },
  { label: "Job Title: Z-A", value: "title-desc" },
];

// Convert salary into annual amount
const getAnnualSalary = (job) => {
  const salary = job.salaryMin;

  if (!Number.isFinite(salary) || salary < 0) {
    return null;
  }

  if (job.salaryPeriod === "month") {
    return salary * 12;
  }

  if (job.salaryPeriod === "year") {
    return salary;
  }

  return null;
};

// Convert posting date into timestamp
const getTimestamp = (job) => {
  const timestamp = Date.parse(job.postedDate);

  return Number.isFinite(timestamp)
    ? timestamp
    : null;
};

// Keep missing values at the end
const compareNumbers = (a, b, descending) => {
  if (a === null && b === null) return 0;
  if (a === null) return 1;
  if (b === null) return -1;

  return descending ? b - a : a - b;
};

// Main sorting function
export function sortJobs(jobs, sortBy = "newest") {

  // Copy the array before sorting
  const sortedJobs = [...jobs];

  switch (sortBy) {

    case "oldest":
      return sortedJobs.sort((a, b) =>
        compareNumbers(
          getTimestamp(a),
          getTimestamp(b),
          false
        )
      );

    case "salary-high":
      return sortedJobs.sort((a, b) =>
        compareNumbers(
          getAnnualSalary(a),
          getAnnualSalary(b),
          true
        )
      );

    case "salary-low":
      return sortedJobs.sort((a, b) =>
        compareNumbers(
          getAnnualSalary(a),
          getAnnualSalary(b),
          false
        )
      );

    case "title-asc":
      return sortedJobs.sort((a, b) =>
        a.title.localeCompare(b.title)
      );

    case "title-desc":
      return sortedJobs.sort((a, b) =>
        b.title.localeCompare(a.title)
      );

    case "newest":
    default:
      return sortedJobs.sort((a, b) =>
        compareNumbers(
          getTimestamp(a),
          getTimestamp(b),
          true
        )
      );
  }
}