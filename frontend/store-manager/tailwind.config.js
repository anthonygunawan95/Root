/** @type {import('tailwindcss').Config} */
export default {
  important: true,
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", "../ui/build/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          100: "#ecedff",
          DEFAULT: "#6356fe",
        },
        foreground: {
          DEFAULT: "#051a51",
        },
      },
    },
  },
  plugins: [],
};
