
import { companyDetails } from "../data/companyDetails.js";

import {
  getCompanyDetails,
  getCompanyJobs,
} from "./getCompanyDetails.js";

export function getCompanyProfile(identifier) {
  // Retrieve existing company information
  const company = getCompanyDetails(identifier);

  // Handle invalid company identifiers
  if (!company) {
    return null;
  }

  // Retrieve extended profile information
  const details = companyDetails.find(
    (item) => item.slug === company.slug
  );

  // Retrieve company job openings
  const openJobs = getCompanyJobs(company.slug);

  return {
    ...company,

    about:
      details?.about ||
      company.description ||
      "Company information is not available.",

    mission: details?.mission || "",
    vision: details?.vision || "",

    culture: details?.culture || [],
    benefits: details?.benefits || [],
    technologies: details?.technologies || [],
    specialties: details?.specialties || [],

    openJobs,
    jobCount: openJobs.length,
  };
}
