import SectionHeading from "./ui/SectionHeading";
import SkillCard from "./ui/SkillCard";
import FadeIn from "./ui/FadeIn";
import { skillsData } from "../data/skills";

export default function Skills() {
  return (
    <section id={skillsData.sectionId} className="py-16 sm:py-20">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading eyebrow={skillsData.eyebrow} title={skillsData.title} subtitle={skillsData.subtitle} />

        <div className="grid gap-5 md:grid-cols-2">
          {skillsData.categories.map((category, index) => (
            <FadeIn key={category.id} delay={index * 0.04}>
              <article className="h-full rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{category.title}</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
