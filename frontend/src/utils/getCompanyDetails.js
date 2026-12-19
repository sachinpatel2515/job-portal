
import { companies } from "../data/companies.js";
import { jobs } from "../data/jobs.js";

const normalize = (value) =>
  String(value ?? "").trim().toLowerCase();

// Find company using its name or slug
export function getCompanyDetails(identifier) {
  const searchValue = normalize(identifier);

  if (!searchValue) {
    return null;
  }

  return (
    companies.find(
      (company) =>
        normalize(company.name) === searchValue ||
        normalize(company.slug) === searchValue
    ) || null
  );
}

// Retrieve all jobs belonging to a company
export function getCompanyJobs(identifier) {
  const company = getCompanyDetails(identifier);

  if (!company) {
    return [];
  }

  return jobs.filter(
    (job) =>
      normalize(job.company) === normalize(company.name)
  );
}

// Count company job listings
export function getCompanyJobCount(identifier) {
  return getCompanyJobs(identifier).length;
}
