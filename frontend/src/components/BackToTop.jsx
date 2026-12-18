
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {

    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    // Check initial scroll position
    toggleVisibility();

    // Register scroll event
    window.addEventListener(
      "scroll",
      toggleVisibility,
      { passive: true }
    );

    // Cleanup event listener
    return () => {
      window.removeEventListener(
        "scroll",
        toggleVisibility
      );
    };

  }, []);

  const scrollToTop = () => {

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });

  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      disabled={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 w-12 h-12 flex items-center justify-center bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 hover:-translate-y-1 cursor-pointer transition-all duration-300 ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >

      <ArrowUp size={23} />

    </button>
  );
}

export default BackToTop;
