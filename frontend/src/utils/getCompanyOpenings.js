
import {
  getCompanyJobs,
} from "./getCompanyDetails.js";

function getPostedTime(job) {
  const time = Date.parse(job.postedDate);

  return Number.isFinite(time)
    ? time
    : -Infinity;
}

export function sortCompanyOpenings(jobs = []) {
  return [...jobs].sort((a, b) => {
    const timeA = getPostedTime(a);
    const timeB = getPostedTime(b);

    if (timeA !== timeB) {
      return timeB > timeA ? 1 : -1;
    }

    return Number(a.id) - Number(b.id);
  });
}

export function getCompanyOpenings(identifier) {
  return sortCompanyOpenings(
    getCompanyJobs(identifier)
  );
}
