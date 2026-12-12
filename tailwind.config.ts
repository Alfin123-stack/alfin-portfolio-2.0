import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: {
        // Landscape phones / very short windows
        short: { raw: "(max-height: 520px) and (orientation: landscape)" },
      },
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--surface) / <alpha-value>)",
          dark: "rgb(var(--surface-dark) / <alpha-value>)",
        },
        line: "rgb(var(--line) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          ink: "rgb(var(--accent-ink) / <alpha-value>)",
          soft: "rgb(var(--accent-soft) / <alpha-value>)",
        },
        board: {
          DEFAULT: "rgb(var(--board) / <alpha-value>)",
          raised: "rgb(var(--board-raised) / <alpha-value>)",
        },
        chalk: "rgb(var(--chalk) / <alpha-value>)",
        mint: "rgb(var(--mint) / <alpha-value>)",
        pink: "rgb(var(--pink) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Gabarito Variable"', "system-ui", "sans-serif"],
        sans: ['"Hanken Grotesk Variable"', "system-ui", "sans-serif"],
        mono: ['"Fragment Mono"', "ui-monospace", "monospace"],
        hand: ['"Gochi Hand"', "cursive"],
      },
      maxWidth: {
        page: "1280px",
      },
      borderRadius: {
        section: "48px",
      },
    },
  },
  plugins: [],
};

export default config;
