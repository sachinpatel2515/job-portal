
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import usePageTitle from "../../hooks/usePageTitle";
import { getPageTitle } from "../../utils/getPageTitle";

function RouteAccessibility() {
  const { pathname } = useLocation();

  const previousPath = useRef(pathname);

  usePageTitle(getPageTitle(pathname));

  useEffect(() => {
    if (previousPath.current === pathname) {
      return;
    }

    previousPath.current = pathname;

    const mainContent =
      document.getElementById("main-content");

    if (mainContent) {
      mainContent.focus({
        preventScroll: true,
      });
    }
  }, [pathname]);

  return null;
}

export default RouteAccessibility;
