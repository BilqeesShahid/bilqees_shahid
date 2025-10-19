/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
  ],
  darkMode: "class", // ✅ ensures manual dark mode works
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f7f5ff",
          100: "#efe9ff",
          500: "#7c3aed",
          600: "#6d28d9",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      boxShadow: {
        glass: "0 10px 30px rgba(12, 12, 14, 0.06)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
