
export function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);

  if (!section) {
    return false;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  section.focus({
    preventScroll: true,
  });

  section.scrollIntoView({
    behavior: prefersReducedMotion
      ? "instant"
      : "smooth",
    block: "start",
  });

  return true;
}
