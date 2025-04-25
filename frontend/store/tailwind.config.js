/** @type {import('tailwindcss').Config} */
export default {
  important: true,
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", "../ui/build/*.js"],
  theme: {
    extend: {
      colors: {
        black: {
          DEFAULT: "#000000",
          700: "#282828",
        },
      },
    },
  },
  plugins: [],
};
