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
    <section id={devInfoData.sectionId} className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_right,rgb(var(--accent)/0.16),transparent_55%)]" />
      <div className="relative mx-auto grid max-w-content items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{devInfoData.greeting}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {devInfoData.name}
          </h1>
          <p className="mt-4 text-lg font-semibold text-ink sm:text-xl">{devInfoData.title}</p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{devInfoData.introduction}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium text-muted">
            <span className="inline-flex items-center gap-2">
              <IoLocationOutline className="text-lg text-accent" aria-hidden="true" />
              {devInfoData.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
              {devInfoData.availability}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              type="button"
              onClick={() => scrollToSection(devInfoData.primaryAction.targetId)}
            >
              {devInfoData.primaryAction.label}
            </Button>
            <Button type="button" variant="secondary" onClick={handleDownloadCV}>
              <HiOutlineDownload aria-hidden="true" />
              {devInfoData.secondaryAction.label}
            </Button>
          </div>

          <SocialLinks links={devInfoData.socialLinks} className="mt-8" />
        </FadeIn>

        <FadeIn delay={0.08} className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm">
            <div className="absolute -inset-3 rounded-[2rem] border border-line" aria-hidden="true" />
            <img
              src={devInfoData.image.src}
              alt={devInfoData.image.alt}
              width="640"
              height="640"
              className="relative aspect-square w-full rounded-[1.6rem] object-cover shadow-card"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
