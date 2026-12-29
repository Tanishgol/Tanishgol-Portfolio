import SectionHeading from "./ui/SectionHeading";
import TimelineItem from "./ui/TimelineItem";
import FadeIn from "./ui/FadeIn";
import { experienceData } from "../data/experience";

export default function Experience() {
  return (
    <section id={experienceData.sectionId} className="bg-surface py-12 sm:py-16 dark:bg-bg">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          eyebrow={experienceData.eyebrow}
          title={experienceData.title}
          subtitle={experienceData.subtitle}
        />

        <div className="space-y-5">
          {experienceData.experiences.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.05}>
              <TimelineItem
                logo={item.logo}
                logoAlt={item.logoAlt}
                title={item.role}
                subtitle={item.organization}
                extra={item.location}
                meta={item.duration}
                points={item.responsibilities}
                tags={item.technologies}
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
