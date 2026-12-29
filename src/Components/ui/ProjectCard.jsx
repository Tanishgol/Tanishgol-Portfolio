import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import Button from "./Button";

export default function ProjectCard({ project }) {
  return (
    <article className="card-lift group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
      <div className="aspect-[16/9] overflow-hidden rounded-t-3xl bg-bg">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition duration-300 motion-safe:group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-semibold text-ink">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        {project.highlights?.length ? (
          <ul className="mt-4 space-y-2 text-sm text-ink">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex min-w-0 gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span className="min-w-0 break-words">{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="max-w-full break-words rounded-full border border-line bg-bg px-3 py-1 text-xs font-semibold text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Button
            as="a"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="min-w-[7.5rem] flex-1 sm:flex-none"
            aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
          >
            <FaGithub aria-hidden="true" />
            GitHub
          </Button>
          {project.liveUrl ? (
            <Button
              as="a"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-[7.5rem] flex-1 sm:flex-none"
              aria-label={`Open live demo of ${project.title} (opens in a new tab)`}
            >
              <FiExternalLink aria-hidden="true" />
              Live Demo
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
