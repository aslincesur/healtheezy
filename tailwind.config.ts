import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1128",
          light: "#111d40",
          deep: "#060c1a",
        },
        teal: {
          DEFAULT: "#14B8A6",
          light: "#2dd4bf",
          dark: "#0d9488",
        },
        gold: {
          DEFAULT: "#FBBF24",
          light: "#fcd34d",
          dark: "#f59e0b",
        },
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
