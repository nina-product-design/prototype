/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      primary: { 100: "#DCE0D2", 200: "#B9C2A6", 300: "#4D523C", 400: "#323429" },
      neutral: { 100: "#FFFFFF", 200: "#F9F7F2", 300: "#F1ECE0", 400: "#E2D9C2", 500: "#C8BFA8", 600: "#EAEAEA", 700: "#A6A6A6", 800: "#6C6C6C", 900: "#161716" },
      accent: { 100: "#FCDED3", 200: "#F69371", 300: "#C5765A" },
      secondary: { 100: "#D0E2E8", 200: "#A2C6D1", 300: "#88ACB7" },
      tertiary: { 100: "#F9F9FE", 200: "#EAD7F3", 300: "#BBACC2" },
      highlight: { 100: "#F6FFCD", 200: "#ECFF92" },
      success: { 100: "#BED9C7", 200: "#2E844A" },
      error: { 100: "#E8CAC6", 200: "#B45446" },
    },
    fontFamily: {
      heading: ['"Saol Text"', "serif"],
      body: ['"Simplon Norm"', "sans-serif"],
      label: ['"Simplon Mono"', "monospace"],
    },
    extend: {
      boxShadow: { prose: "2px 2px 3px #eaeaea" },
      borderRadius: { 10: "10px", 12: "12px", 20: "20px", 60: "60px" },
    },
  },
  plugins: [],
};