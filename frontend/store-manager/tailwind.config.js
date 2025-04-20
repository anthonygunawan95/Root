import plugin from "tailwindcss/plugin";
import animate from "tailwindcss-animate";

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
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      // For data-state
      addVariant("data-state-open", '&[data-state="open"]');
      addVariant("data-state-closed", '&[data-state="closed"]');
    }),
    animate,
  ],
};
