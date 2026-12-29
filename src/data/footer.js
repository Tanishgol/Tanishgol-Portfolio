import { navbarData } from "./navbar";
import { siteData } from "./site";
import { contactData } from "./contact";

export const footerData = {
  name: siteData.name,
  title: siteData.title,
  description: "Full-stack developer and cybersecurity student based in Melbourne, Australia.",
  navItems: navbarData.navItems,
  socialLinks: contactData.socialLinks,
  backToTopLabel: "Back to top",
};
