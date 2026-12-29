import { useEffect, useMemo, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import Button from "./ui/Button";
import { navbarData } from "../data/navbar";
import { useActiveSection } from "../hooks/useActiveSection";
import { scrollToSection } from "../utils/scroll";
import { getCvPath } from "../utils/paths";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const sectionIds = useMemo(
    () => [navbarData.brand.scrollTo, ...navbarData.navItems.map((item) => item.id)],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavigate = (event, sectionId) => {
    event.preventDefault();
    scrollToSection(sectionId);
    setIsOpen(false);
  };

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = getCvPath();
    link.download = navbarData.cv.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsOpen(false);
  };

  const navLinkClass = (id) =>
    `rounded-full px-3 py-2 text-sm font-semibold transition ${
      activeSection === id ? "bg-accent/10 text-accent" : "text-muted hover:text-ink"
    }`;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-50 border-b transition ${
          scrolled ? "border-line bg-bg/90 backdrop-blur-md" : "border-transparent bg-bg/80 backdrop-blur-sm"
        }`}
      >
        <nav className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-3 sm:px-6" aria-label="Primary">
          <a
            href={`#${navbarData.brand.scrollTo}`}
            onClick={(event) => handleNavigate(event, navbarData.brand.scrollTo)}
            className="font-display text-lg font-semibold tracking-tight text-ink"
          >
            {navbarData.brand.label}
          </a>

          <div className="hidden items-center gap-2 xl:flex">
            <ul className="flex items-center gap-1">
              {navbarData.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => handleNavigate(event, item.id)}
                    className={navLinkClass(item.id)}
                    aria-current={activeSection === item.id ? "true" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button type="button" onClick={handleDownloadCV} className="ml-2">
              {navbarData.cv.buttonText}
            </Button>
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? <HiX className="text-xl" aria-hidden="true" /> : <HiMenu className="text-xl" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-[60] bg-ink/40 xl:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 cursor-default"
              aria-label="Close navigation menu"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="absolute inset-x-4 top-20 rounded-3xl border border-line bg-surface p-4 shadow-card"
              initial={reduceMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            >
              <ul className="flex flex-col gap-1">
                {navbarData.navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => handleNavigate(event, item.id)}
                      className={`block rounded-2xl px-4 py-3 text-base font-semibold ${
                        activeSection === item.id ? "bg-accent/10 text-accent" : "text-ink"
                      }`}
                      aria-current={activeSection === item.id ? "true" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <Button type="button" onClick={handleDownloadCV} className="mt-3 w-full">
                {navbarData.cv.buttonText}
              </Button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
