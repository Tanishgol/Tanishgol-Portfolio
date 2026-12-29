import { HiArrowUp } from "react-icons/hi";
import SocialLinks from "./ui/SocialLinks";
import { footerData } from "../data/footer";
import { scrollToSection } from "../utils/scroll";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg py-10">
      <div className="mx-auto flex max-w-content flex-col gap-8 px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-xl font-semibold text-ink">{footerData.name}</p>
            <p className="mt-2 max-w-sm text-sm text-muted">{footerData.title}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {footerData.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="text-sm font-medium text-muted transition hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © {currentYear} {footerData.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <SocialLinks links={footerData.socialLinks} />
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-accent hover:text-accent"
              aria-label={footerData.backToTopLabel}
            >
              <HiArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
