import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const iconMap = {
  github: FaGithub,
  twitter: FaTwitter,
  linkedin: FaLinkedin,
};

export default function SocialLinks({ links, className = "" }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map((link) => {
        const Icon = iconMap[link.id];
        return (
          <li key={link.id}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-line bg-surface text-lg text-ink transition duration-[180ms] hover:border-accent hover:bg-elevated hover:text-accent"
            >
              {Icon ? <Icon aria-hidden="true" /> : link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
