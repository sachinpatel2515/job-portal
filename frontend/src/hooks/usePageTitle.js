
import { useEffect } from "react";

function usePageTitle(title) {
  useEffect(() => {
    if (
      typeof title !== "string" ||
      !title.trim()
    ) {
      return;
    }

    document.title = title;
  }, [title]);
}

export default usePageTitle;
