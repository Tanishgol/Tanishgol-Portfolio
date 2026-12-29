/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Manrope", "system-ui", "sans-serif"],
      },
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        elevated: "rgb(var(--elevated) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        subtle: "rgb(var(--subtle) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-fg": "rgb(var(--accent-fg) / <alpha-value>)",
        highlight: "rgb(var(--highlight) / <alpha-value>)",
        "section-tint": "rgb(var(--section-tint) / <alpha-value>)",
      },
      boxShadow: {
        card: "0 10px 30px -18px rgb(15 23 32 / 0.35)",
      },
      maxWidth: {
        content: "75rem",
      },
      borderRadius: {
        button: "12px",
        card: "16px",
        showcase: "20px",
      },
    },
  },
  plugins: [],
};
