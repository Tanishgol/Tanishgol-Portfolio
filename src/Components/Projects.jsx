import SectionHeading from "./ui/SectionHeading";
import ProjectCard from "./ui/ProjectCard";
import FadeIn from "./ui/FadeIn";
import { workData } from "../data/work";

export default function Projects() {
  return (
    <section id={workData.sectionId} className="border-y border-line bg-surface py-12 sm:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading eyebrow={workData.eyebrow} title={workData.title} subtitle={workData.subtitle} />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {workData.projects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.05} className="h-full">
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
