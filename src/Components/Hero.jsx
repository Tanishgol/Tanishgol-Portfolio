import { IoLocationOutline } from "react-icons/io5";
import { HiOutlineDownload } from "react-icons/hi";
import Button from "./ui/Button";
import SocialLinks from "./ui/SocialLinks";
import FadeIn from "./ui/FadeIn";
import { devInfoData } from "../data/devinfo";
import { navbarData } from "../data/navbar";
import { scrollToSection } from "../utils/scroll";
import { getCvPath } from "../utils/paths";

export default function Hero() {
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = getCvPath();
    link.download = navbarData.cv.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id={devInfoData.sectionId} className="relative overflow-hidden py-16 md:py-20 lg:py-28">
      <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(var(--accent)/0.18),transparent_68%)] lg:right-16" />
      <div className="relative mx-auto grid max-w-content items-center gap-12 px-5 md:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <FadeIn>
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent">
            {devInfoData.greeting}
          </p>
          <h1 className="mt-3 font-display text-[40px] font-semibold leading-[1.08] tracking-tight text-ink md:text-[56px] lg:text-[72px]">
            {devInfoData.name}.
          </h1>
          <p className="mt-4 font-display text-[22px] font-semibold text-ink md:text-[24px] lg:text-[26px]">
            {devInfoData.title}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-[17px]">
            {devInfoData.introduction}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium text-subtle">
            <span className="inline-flex items-center gap-2">
              <IoLocationOutline className="text-lg text-accent" aria-hidden="true" />
              {devInfoData.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-highlight" aria-hidden="true" />
              {devInfoData.availability}
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              type="button"
              onClick={() => scrollToSection(devInfoData.primaryAction.targetId)}
              className="w-full sm:w-auto"
            >
              {devInfoData.primaryAction.label}
            </Button>
            <Button type="button" variant="secondary" onClick={handleDownloadCV} className="w-full sm:w-auto">
              <HiOutlineDownload aria-hidden="true" />
              {devInfoData.secondaryAction.label}
            </Button>
          </div>

          <SocialLinks links={devInfoData.socialLinks} className="mt-8" />
        </FadeIn>

        <FadeIn delay={0.08} className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[22rem]">
            <div
              className="absolute -inset-4 rounded-[24px] bg-[radial-gradient(circle_at_center,rgb(var(--accent)/0.22),transparent_70%)]"
              aria-hidden="true"
            />
            <div
              className="absolute -left-3 -top-3 h-16 w-16 rounded-tl-showcase border-l-2 border-t-2 border-accent/70"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-3 -right-3 h-16 w-16 rounded-br-showcase border-b-2 border-r-2 border-accent/70"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-showcase border border-line bg-surface p-2 shadow-card">
              <img
                src={devInfoData.image.src}
                alt={devInfoData.image.alt}
                width="640"
                height="640"
                className="aspect-square w-full rounded-[16px] object-cover"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
