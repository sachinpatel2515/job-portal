
import { jobs } from "../data/jobs.js";
import { jobDetails } from "../data/jobDetails.js";

export function getJobDetails(id) {
  const jobId = Number(id);

  // Validate job ID
  if (!Number.isInteger(jobId) || jobId <= 0) {
    return null;
  }

  // Find original job
  const job = jobs.find(
    (item) => item.id === jobId
  );

  if (!job) {
    return null;
  }

  // Find extended job information
  const details = jobDetails.find(
    (item) => item.jobId === jobId
  );

  // Combine both objects
  return {
    ...job,
    ...details,
  };
}
