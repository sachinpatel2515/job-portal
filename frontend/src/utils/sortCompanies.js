
import { getCompanyJobCount } from "./getCompanyDetails.js";

export const companySortOptions = [
  {
    label: "Company Name: A-Z",
    value: "name-asc",
  },
  {
    label: "Company Name: Z-A",
    value: "name-desc",
  },
  {
    label: "Most Job Listings",
    value: "jobs-desc",
  },
  {
    label: "Fewest Job Listings",
    value: "jobs-asc",
  },
  {
    label: "Recently Founded",
    value: "founded-desc",
  },
  {
    label: "Oldest Founded",
    value: "founded-asc",
  },
];

// Compare company names
const compareNames = (a, b) =>
  String(a.name ?? "").localeCompare(
    String(b.name ?? ""),
    "en",
    { sensitivity: "base" }
  );

// Validate founding year
const getFoundedYear = (company) => {
  if (
    company.founded == null ||
    String(company.founded).trim() === ""
  ) {
    return null;
  }

  const year = Number(company.founded);

  return Number.isInteger(year) && year > 0
    ? year
    : null;
};

// Compare founding years
const compareFoundedYears = (
  a,
  b,
  descending = false
) => {
  const yearA = getFoundedYear(a);
  const yearB = getFoundedYear(b);

  if (yearA === null && yearB === null) {
    return compareNames(a, b);
  }

  if (yearA === null) return 1;
  if (yearB === null) return -1;

  const difference = descending
    ? yearB - yearA
    : yearA - yearB;

  return difference || compareNames(a, b);
};

// Main sorting function
export function sortCompanies(
  companies = [],
  sortBy = "name-asc",
  getJobCount = getCompanyJobCount
) {
  const sortedCompanies = [...companies];

  switch (sortBy) {
    case "name-desc":
      return sortedCompanies.sort(
        (a, b) => compareNames(b, a)
      );

    case "jobs-desc":
    case "jobs-asc": {
      const records = sortedCompanies.map(
        (company) => ({
          company,
          count: getJobCount(
            company.slug || company.name
          ),
        })
      );

      return records
        .sort((a, b) => {
          const difference =
            sortBy === "jobs-desc"
              ? b.count - a.count
              : a.count - b.count;

          return (
            difference ||
            compareNames(a.company, b.company)
          );
        })
        .map((record) => record.company);
    }

    case "founded-desc":
      return sortedCompanies.sort(
        (a, b) =>
          compareFoundedYears(a, b, true)
      );

    case "founded-asc":
      return sortedCompanies.sort(
        (a, b) =>
          compareFoundedYears(a, b)
      );

    case "name-asc":
    default:
      return sortedCompanies.sort(compareNames);
  }
}
