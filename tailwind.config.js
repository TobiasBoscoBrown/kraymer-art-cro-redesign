/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        ink2: "#0B0B0C",
        panel: "#111113",
        muted: "#A1A1AA",
        gold: "#C7A24A",
        goldlite: "#E6C879",
        ivory: "#F4F1EA",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        display: ['"Anton"', "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      borderColor: {
        hair: "rgba(199,162,74,.35)",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(199,162,74,.35)",
      },
      keyframes: {
        fadeup: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeup: "fadeup .4s ease both",
      },
    },
  },
  plugins: [],
};
