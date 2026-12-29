export function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (!element) return false;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
  return true;
}
