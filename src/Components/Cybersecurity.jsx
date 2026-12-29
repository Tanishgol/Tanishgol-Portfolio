import { HiOutlineExternalLink } from "react-icons/hi";
import { HiOutlineShieldCheck } from "react-icons/hi2";
import { MdOutlineSecurity } from "react-icons/md";
import { TbTargetArrow } from "react-icons/tb";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";
import Button from "./ui/Button";
import { cybersecurityData } from "../data/cybersecurity";

const interestIcons = {
  "ethical-hacking": TbTargetArrow,
  "offensive-security": MdOutlineSecurity,
  "web-app-security": HiOutlineShieldCheck,
  "vulnerability-awareness": HiOutlineShieldCheck,
};

export default function Cybersecurity() {
  return (
    <section id={cybersecurityData.sectionId} className="bg-surface py-12 sm:py-16 dark:bg-section-tint">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          eyebrow={cybersecurityData.eyebrow}
          title={cybersecurityData.title}
          subtitle={cybersecurityData.subtitle}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <FadeIn>
            <article className="card-lift h-full rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-button bg-elevated text-xl text-accent">
                <HiOutlineShieldCheck aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">
                {cybersecurityData.journey.title}
              </h3>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                {cybersecurityData.journey.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          </FadeIn>

          <FadeIn delay={0.05}>
            <article className="card-lift h-full rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-button bg-elevated text-xl text-accent">
                <MdOutlineSecurity aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">
                {cybersecurityData.handsOn.title}
              </h3>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                {cybersecurityData.handsOn.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          </FadeIn>
        </div>

        <FadeIn delay={0.08} className="mt-5">
          <article className="card-lift rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-6">
            <h3 className="font-display text-xl font-semibold text-ink">
              {cybersecurityData.interests.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{cybersecurityData.interests.note}</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {cybersecurityData.interests.items.map((item) => {
                const Icon = interestIcons[item.id] || HiOutlineShieldCheck;
                return (
                  <li key={item.id} className="chip-hover rounded-2xl border border-line bg-bg p-4">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-lg text-accent">
                        <Icon aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-semibold text-ink">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
                        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                          Learning area
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </article>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-5">
          <article className="card-lift flex flex-col gap-5 rounded-3xl border border-line bg-surface p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">
                {cybersecurityData.profile.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                {cybersecurityData.profile.description}
              </p>
            </div>
            <Button
              as="a"
              href={cybersecurityData.profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              {cybersecurityData.profile.label}
              <HiOutlineExternalLink aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </Button>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}
