/** @type {import('tailwindcss').Config} */
export default {
  important: true,
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", "../ui/build/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          100: "#e6f5eb",
          DEFAULT: "#21442c",
        },
        foreground: {
          DEFAULT: "#051a51",
        },
        background: {
          DEFAULT: "var(--background)",
        },
      },
      boxShadow: {
        even: "0 2px 12px rgba(0, 0, 0, 0.12)",
      },
    },
  },
  plugins: [],
};
