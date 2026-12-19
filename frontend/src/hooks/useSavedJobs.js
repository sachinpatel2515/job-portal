
import { useContext } from "react";
import SavedJobsContext from "../context/SavedJobsContext";

function useSavedJobs() {

  const context = useContext(SavedJobsContext);

  if (context === null) {
    throw new Error(
      "useSavedJobs must be used within SavedJobsProvider"
    );
  }

  return context;
}

export default useSavedJobs;
