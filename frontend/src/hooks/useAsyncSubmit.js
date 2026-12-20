
import {
  useState,
  useRef,
  useCallback,
} from "react";

import {
  getAuthErrorMessage,
} from "../utils/authErrors";

function useAsyncSubmit() {
  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [message, setMessage] =
    useState("");

  // Immediate duplicate-submission protection
  const submittingRef = useRef(false);

  const clearFeedback = useCallback(() => {
    setError("");
    setMessage("");
  }, []);

  const execute = useCallback(async (action) => {

    // Prevent duplicate submissions
    if (submittingRef.current) {
      return {
        ok: false,
        skipped: true,
      };
    }

    submittingRef.current = true;

    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      const result = await action();

      if (result?.message) {
        setMessage(result.message);
      }

      return {
        ok: true,
        data: result,
      };

    } catch (requestError) {

      setError(
        getAuthErrorMessage(requestError)
      );

      return {
        ok: false,
      };

    } finally {

      submittingRef.current = false;

      setIsLoading(false);

    }
  }, []);

  return {
    isLoading,
    error,
    message,
    execute,
    clearFeedback,
  };
}

export default useAsyncSubmit;
