import tanishImage from "../Assets/Tanish_passport_opt.jpg";

export const devInfoData = {
  sectionId: "home",
  greeting: "Hello, I'm",
  name: "Tanishgol",
  title: "Full Stack Developer | Cybersecurity Student",
  introduction:
    "I build fast, responsive web applications and study how to keep systems, networks, and applications secure. Currently pursuing a Bachelor of Cyber Security at RMIT University, Melbourne.",
  location: "Melbourne, Australia",
  availability: "Available for new projects",
  primaryAction: {
    label: "View Projects",
    targetId: "projects",
  },
  secondaryAction: {
    label: "Download CV",
  },
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/Tanishgol",
    },
    {
      id: "twitter",
      label: "Twitter",
      url: "https://x.com/tanishgol",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/tanish-gol-330a34284/",
    },
  ],
  image: {
    src: tanishImage,
    alt: "Portrait of Tanishgol",
  },
};
