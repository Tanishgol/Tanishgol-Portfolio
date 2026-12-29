import SectionHeading from "./ui/SectionHeading";
import TimelineItem from "./ui/TimelineItem";
import FadeIn from "./ui/FadeIn";
import { educationData } from "../data/education";

export default function Education() {
  return (
    <section id={educationData.sectionId} className="border-y border-line bg-bg py-12 sm:py-16 dark:bg-surface">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          eyebrow={educationData.eyebrow}
          title={educationData.title}
          subtitle={educationData.subtitle}
        />

        <div className="space-y-5">
          {educationData.educationList.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.05}>
              <TimelineItem
                logo={item.logo}
                logoAlt={item.logoAlt}
                title={item.degree}
                subtitle={item.institution}
                extra={item.cgpa ? `CGPA: ${item.cgpa}` : null}
                meta={item.duration}
                points={item.points}
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
