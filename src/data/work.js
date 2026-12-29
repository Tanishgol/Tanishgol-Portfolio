import Project1 from "../Assets/Project-1.png";
import Project2 from "../Assets/Project-2.jpeg";
import Project3 from "../Assets/Project-3.png";

export const workData = {
  sectionId: "projects",
  eyebrow: "Projects",
  title: "Featured Projects",
  subtitle: "Selected applications for invoicing, personal finance, and restaurant operations.",
  projects: [
    {
      id: "invoice",
      title: "Enhanced Invoice System",
      description:
        "A responsive invoice builder that collects customer and product details, calculates tax and totals, and downloads the invoice as a PDF.",
      image: Project1,
      imageAlt:
        "Enhanced Invoice System screenshot showing customer details, product entry, tax, and invoice summary",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "jsPDF"],
      highlights: [
        "Captures customer details with form validation",
        "Adds, edits, and deletes products with quantity, rate, and tax",
        "Calculates subtotal, tax, loyalty points, and total",
        "Downloads the completed invoice as a PDF",
      ],
      githubUrl: "https://github.com/Tanishgol/Invoice",
    },
    {
      id: "expense-manager",
      title: "Expense Manager",
      description:
        "A browser-based finance app for recording income and expenses, setting category budgets, and reviewing spending through charts.",
      image: Project2,
      imageAlt:
        "Expense Manager screenshot showing expense entry, a spending bar chart, and an expense table",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "Chart.js"],
      highlights: [
        "Adds, edits, and deletes categorised expenses",
        "Records income and shows income distribution",
        "Sets category budgets with progress tracking",
        "Stores records in the browser with localStorage",
      ],
      githubUrl: "https://github.com/Tanishgol/Expense-Manager",
    },
    {
      id: "rms",
      title: "Restaurant Management System",
      description:
        "A restaurant operations app for managing tables, tracking orders, and generating bills from served items.",
      image: Project3,
      imageAlt:
        "Restaurant Management System screenshot showing table cards, occupancy status, and billing actions",
      technologies: ["React", "Tailwind CSS", "jsPDF"],
      highlights: [
        "Adds tables and shows occupancy, guests, and order status",
        "Tracks menu items as served or pending",
        "Calculates bills with tax and discount, then downloads a PDF",
        "Reviews sales history and stores data in localStorage",
      ],
      githubUrl: "https://github.com/Tanishgol/RMS-static",
    },
  ],
};
