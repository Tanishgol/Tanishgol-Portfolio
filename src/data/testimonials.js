import Avatar from "../Assets/placeholderimage.png";
import robert from "../Assets/Robert Kocharyan.jfif";
import sohel from "../Assets/Sohel Khan.jfif";

export const testimonialsData = {
  sectionId: "testimonials",
  eyebrow: "Testimonials",
  title: "Testimonials",
  subtitle: "Notes shared by people in my network.",
  testimonials: [
    {
      avatar: Avatar,
      avatarAlt: "Placeholder profile image for Rohit Kadam",
      quote:
        "Components are the best part about React. They let you reuse code elegantly and also help maintain clean code structure.",
      name: "Rohit Kadam",
      role: "Student at NMIMS",
    },
    {
      avatar: sohel,
      avatarAlt: "Portrait of Sohel Khan",
      quote:
        "React gets easier when you truly understand hooks — not just useEffect copy-paste. Think state → lifecycle → data flow → real components.",
      name: "Sohel Khan",
      role: "Founder of RoadmapFinder",
    },
    {
      avatar: robert,
      avatarAlt: "Portrait of Robert Kocharyan",
      quote:
        "React Router really changes the feel of an app, making navigation smooth and structured. I usually start with the Home page—it sets the foundation for the rest.",
      name: "Robert Kocharyan",
      role: "Web Developer",
    },
  ],
};
