import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#0A0C10",
        ink: "#F5F7FA",
        signal: "#22D3EE",
        signal2: "#7C6CFF",
        moss: "#3F6B52",
        rule: "rgba(245,247,250,0.1)",
        muted: "#8A93A3",
        surface: "#12151C",
        surface2: "#181C25",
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
