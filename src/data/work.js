import Project1 from "../Assets/Project-1.png";
import Project2 from "../Assets/Project-2.jpeg";
import Project3 from "../Assets/Project-3.png";

export const workData = {
  sectionId: "projects",
  eyebrow: "Projects",
  title: "Projects",
  subtitle: "Selected projects I have built.",
  projects: [
    {
      id: "invoice",
      title: "Enhanced Invoice System",
      description:
        "A responsive Enhanced Invoice System designed to help users generate invoices by capturing customer and product details, calculating totals with tax, and generating a PDF version of the invoice.",
      image: Project1,
      imageAlt:
        "Enhanced Invoice System screenshot showing customer details, product entry, and invoice summary",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "jsPDF"],
      highlights: [
        "Captures customer and product details",
        "Calculates totals with tax",
        "Generates a PDF version of the invoice",
      ],
      githubUrl: "https://github.com/Tanishgol/Invoice",
    },
    {
      id: "expense-manager",
      title: "Expense-Manager",
      description:
        "The Expense Management System is a comprehensive web application designed to help users track their income, expenses, and budgets effectively.",
      image: Project2,
      imageAlt:
        "Expense Management System screenshot showing expense entry, a bar chart, and an expense table",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "AJAX"],
      highlights: [
        "Tracks income, expenses, and budgets",
        "Displays expense distribution in a bar graph",
        "Supports adding and managing expense records",
      ],
      githubUrl: "https://github.com/Tanishgol/Expense-Manager",
    },
    {
      id: "rms",
      title: "Restaurant Management System",
      description:
        "An application for managing restaurant tables, orders, and bills with real-time analytics and featuring dynamic billing, sales history tracking, dark mode support, and full localStorage persistence.",
      image: Project3,
      imageAlt:
        "Restaurant Management System screenshot showing table cards, occupancy status, and billing actions",
      technologies: ["ReactJS", "TailwindCSS", "jsPDF"],
      highlights: [
        "Manages restaurant tables, orders, and bills",
        "Includes sales history tracking and dark mode",
        "Persists data with localStorage",
      ],
      githubUrl: "https://github.com/Tanishgol/RMS-static",
    },
  ],
};
