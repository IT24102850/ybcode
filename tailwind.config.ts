import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F5F3EE", // Now used for light text
        ink: "#13151B",   // Now used for dark backgrounds
        signal: "#2A4CFF",
        moss: "#3F6B52",
        rule: "#2A2D33",  // A darker rule for borders
        muted: "#A0A3A8", // A lighter muted color for secondary text
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(19,21,27,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(19,21,27,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      maxWidth: {
        content: "1360px",
      },
    },
  },
  plugins: [],
};

export default config;
