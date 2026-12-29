import DreamSpotLogo from "../Assets/dreamSpot_logo.png";

export const experienceData = {
  sectionId: "experience",
  eyebrow: "Experience",
  title: "Experience",
  subtitle: "A summary of my most recent professional experience.",
  experiences: [
    {
      id: "intern",
      organization: "DreamSpot IT Academy",
      role: "Web Developer Intern",
      location: "Rajkot, Gujarat",
      duration: "May 2024 - June 2024",
      logo: DreamSpotLogo,
      logoAlt: "DreamSpot IT Academy logo",
      responsibilities: [
        "Selected as a Web Developer Intern at Dreamspot IT Academy after an evaluation of technical skills and aptitude.",
        "Worked on real-world web development tasks using HTML, CSS, JavaScript, Bootstrap, and ReactJS, gaining hands-on industry experience.",
        "Successfully completed a 1.5-month Web Development Internship and received an internship completion certificate.",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "ReactJS"],
    },
    {
      id: "trainee",
      organization: "DreamSpot IT Academy",
      role: "Full-Stack Web Developer Trainee",
      duration: "June 2024 - June 2025",
      logo: DreamSpotLogo,
      logoAlt: "DreamSpot IT Academy logo",
      responsibilities: [
        "Contributed to multiple projects, gaining practical insights into modern web development practices.",
        "Acquired hands-on experience with key technologies, including HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, ReactJS, Redux, Next.js, NodeJS, ExpressJS, MongoDB, and Git/GitHub.",
        "Completed the trainee period in Full-Stack Web Development.",
      ],
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Bootstrap",
        "Tailwind CSS",
        "ReactJS",
        "Redux",
        "Next.js",
        "NodeJS",
        "ExpressJS",
        "MongoDB",
        "Git/GitHub",
      ],
    },
  ],
};
