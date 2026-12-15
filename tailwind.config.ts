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
        stonebg: "#F7F6F2",
        "stonebg-deep": "#EFECE4",
        forest: {
          DEFAULT: "#1B3B2B",
          dark: "#132A1E",
          light: "#264F3B",
        },
        sage: {
          DEFAULT: "#4A6B56",
          soft: "#E7EEE9",
        },
        earth: {
          DEFAULT: "#9A6B42",
          soft: "#F4ECE4",
        },
        ink: {
          DEFAULT: "#1A241E",
          muted: "#4E5B53",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 35px -12px rgba(27, 59, 43, 0.08)",
        card: "0 4px 20px -4px rgba(27, 59, 43, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
