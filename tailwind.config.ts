import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFBF6",
          100: "#FDF3EC",
          200: "#F6DCC7",
        },
        navy: {
          600: "#4A4152",
          700: "#3A3240",
          800: "#2E2833",
          900: "#231F27",
        },
        amber: {
          400: "#E8A94D",
          500: "#D98F2E",
        },
        slate: {
          450: "#8C7F82",
        },
      },
      fontFamily: {
        serif: ["'Source Serif 4'", "'Georgia'", "serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 4px rgba(43, 31, 39, 0.05), 0 20px 44px -14px rgba(216, 146, 46, 0.22)",
        modal: "0 26px 70px -16px rgba(35, 31, 39, 0.42), 0 0 0 1px rgba(255,255,255,0.55)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-in-scale": {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out",
        "fade-in-scale": "fade-in-scale 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-up": "slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;