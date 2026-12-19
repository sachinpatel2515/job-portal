
import { useState, useEffect } from "react";
import SavedJobsContext from "./SavedJobsContext";

const STORAGE_KEY = "savedJobs";

// Read saved jobs from browser storage
function getInitialSavedJobs() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    const parsed = JSON.parse(stored || "[]");

    if (!Array.isArray(parsed)) {
      return [];
    }

    return [
      ...new Set(
        parsed.filter(
          (id) => Number.isInteger(id) && id > 0
        )
      ),
    ];
  } catch {
    return [];
  }
}

function SavedJobsProvider({ children }) {

  const [savedJobs, setSavedJobs] = useState(
    getInitialSavedJobs
  );

  // Persist saved jobs
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedJobs)
      );
    } catch {
      // Browser storage may be unavailable
    }
  }, [savedJobs]);

  // Save a job
  const saveJob = (jobId) => {

    if (!Number.isInteger(jobId) || jobId <= 0) {
      return;
    }

    setSavedJobs((previous) =>
      previous.includes(jobId)
        ? previous
        : [...previous, jobId]
    );
  };

  // Remove a saved job
  const removeJob = (jobId) => {
    setSavedJobs((previous) =>
      previous.filter((id) => id !== jobId)
    );
  };

  // Toggle bookmark
  const toggleSaveJob = (jobId) => {

    if (!Number.isInteger(jobId) || jobId <= 0) {
      return;
    }

    setSavedJobs((previous) =>
      previous.includes(jobId)
        ? previous.filter((id) => id !== jobId)
        : [...previous, jobId]
    );
  };

  // Check whether a job is saved
  const isJobSaved = (jobId) => {
    return savedJobs.includes(jobId);
  };

  // Remove all saved jobs
  const clearSavedJobs = () => {
    setSavedJobs([]);
  };

  // Global context value
  const value = {
    savedJobs,
    savedCount: savedJobs.length,
    saveJob,
    removeJob,
    toggleSaveJob,
    isJobSaved,
    clearSavedJobs,
  };

  return (
    <SavedJobsContext.Provider value={value}>

      {children}

    </SavedJobsContext.Provider>
  );
}

export default SavedJobsProvider;
