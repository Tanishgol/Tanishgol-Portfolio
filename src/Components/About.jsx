import { FaCheckCircle } from "react-icons/fa";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";
import { aboutData } from "../data/about";

export default function About() {
  return (
    <section id={aboutData.sectionId} className="border-y border-line bg-surface py-12 sm:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading eyebrow={aboutData.eyebrow} title={aboutData.title} subtitle={aboutData.subtitle} />

        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <FadeIn>
            <img
              src={aboutData.image.src}
              alt={aboutData.image.alt}
              loading="lazy"
              decoding="async"
              className="mx-auto aspect-[4/5] w-full max-w-md rounded-3xl object-cover shadow-card"
            />
          </FadeIn>

          <FadeIn delay={0.06}>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{aboutData.heading}</h3>
            <div className="mt-5 max-w-2xl space-y-5 text-base leading-7 text-muted">
              {aboutData.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                Follow me on{" "}
                <a
                  href={aboutData.socialLinks.twitter.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent transition duration-[180ms] hover:underline"
                >
                  {aboutData.socialLinks.twitter.label}
                </a>{" "}
                for tech updates, connect with me on{" "}
                <a
                  href={aboutData.socialLinks.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent transition duration-[180ms] hover:underline"
                >
                  {aboutData.socialLinks.linkedin.label}
                </a>{" "}
                for professional updates, or view my{" "}
                <a
                  href={aboutData.socialLinks.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent transition duration-[180ms] hover:underline"
                >
                  {aboutData.socialLinks.github.label}
                </a>{" "}
                projects.
              </p>
            </div>

            <h3 className="mt-8 font-display text-lg font-semibold text-ink">{aboutData.quickFactsTitle}</h3>
            <ul className="mt-4 space-y-3">
              {aboutData.quickFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-3 text-sm leading-6 text-ink sm:text-base">
                  <FaCheckCircle className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
