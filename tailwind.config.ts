import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep teal — primary brand color (headings, buttons, the dark CTA band)
        teal: {
          50: "#eef4f3",
          100: "#d6e6e4",
          200: "#aecbc8",
          400: "#2f6b68",
          500: "#1a4a48",
          600: "#143c3c",
          700: "#102f2f",
          800: "#0c2424",
          900: "#081a1a",
          950: "#051212",
        },
        // Burnt terracotta — secondary accent (eyebrows, small highlights)
        terracotta: {
          400: "#c25f28",
          500: "#aa460a",
          600: "#8f3a08",
        },
        // Gold — tertiary accent (dividers, decorative details)
        gold: {
          400: "#d1a05a",
          500: "#be8c3c",
        },
        // Warm sand/tan — light neutral backgrounds and borders
        sand: {
          50: "#faf8f5",
          100: "#f0e9df",
          200: "#ddd0bb",
          300: "#b8a48a",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "system-ui",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(23,80,72,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(23,80,72,0.06) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;
