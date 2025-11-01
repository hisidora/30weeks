import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f4f6f9",
          100: "#e9ecf3",
          200: "#c8cfdd",
          300: "#a6b2c8",
          400: "#64729a",
          500: "#334267",
          600: "#283551",
          700: "#1d283b",
          800: "#131b26",
          900: "#0b1118"
        }
      }
    }
  },
  plugins: []
};

export default config;
