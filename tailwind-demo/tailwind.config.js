/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 500: "#6366F1", 600: "#4F46E5", 700: "#3730A3" },
        teal: { 400: "#2DD4BF", 500: "#0F9F9A" }
      },
      fontFamily: { sans: ["DM Sans", "system-ui", "sans-serif"] }
    }
  },
  plugins: []
};
