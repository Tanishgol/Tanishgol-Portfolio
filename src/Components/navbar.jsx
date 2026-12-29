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
    `relative inline-flex min-h-[44px] items-center px-3 text-sm font-semibold transition duration-[180ms] ${
      activeSection === id ? "text-accent" : "text-muted hover:text-ink"
    }`;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-button focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-[70] border-b border-line backdrop-blur-md transition duration-[180ms] ${
          scrolled ? "bg-bg/95 shadow-sm" : "bg-bg/80"
        }`}
      >
        <nav
          className="mx-auto flex max-w-content items-center justify-between gap-4 px-5 py-3 md:px-6"
          aria-label="Primary"
        >
          <a
            href={`#${navbarData.brand.scrollTo}`}
            onClick={(event) => handleNavigate(event, navbarData.brand.scrollTo)}
            className="inline-flex min-h-[44px] items-center font-display text-lg font-semibold tracking-tight text-ink transition duration-[180ms] hover:text-accent"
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
                    {activeSection === item.id ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-accent"
                        transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
                        aria-hidden="true"
                      />
                    ) : null}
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-line bg-surface text-ink transition duration-[180ms] hover:border-accent hover:bg-elevated hover:text-accent"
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
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="absolute inset-0 cursor-default"
              aria-label="Close navigation menu"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="absolute inset-x-5 top-20 max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-card border border-line bg-surface p-4 shadow-card"
              initial={reduceMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <ul className="flex flex-col gap-1">
                {navbarData.navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => handleNavigate(event, item.id)}
                      className={`flex min-h-[44px] items-center rounded-button px-4 py-3 text-base font-semibold transition duration-[180ms] ${
                        activeSection === item.id
                          ? "bg-accent/10 text-accent"
                          : "text-ink hover:bg-elevated hover:text-accent"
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
