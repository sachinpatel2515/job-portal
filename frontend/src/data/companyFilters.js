
import { companies } from "./companies.js";

// Generate unique filter options
function createOptions(values) {
  return [...new Set(values.filter(Boolean))]
    .sort((a, b) => a.localeCompare(b))
    .map((value) => ({
      label: value,
      value: value,
    }));
}

export const companyFilters = [
  {
    id: "industry",
    title: "Industry",
    options: createOptions(
      companies.map((company) => company.industry)
    ),
  },

  {
    id: "city",
    title: "Location",
    options: createOptions(
      companies.map((company) => company.headquarters)
    ),
  },

  {
    id: "size",
    title: "Company Size",
    options: createOptions(
      companies.map((company) => company.size)
    ),
  },
];
