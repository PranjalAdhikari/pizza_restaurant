import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0A0908",
        ink: "#F2EBDA",
        cream: "#E8DEC4",
        blood: "#C8341F",
        ember: "#E4571B",
        gold: "#E0A14A",
        char: "#1A1411",
        mute: "#8A7E6E",
        line: "#231D18",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        editorial: ["var(--font-editorial)", "ui-serif", "Georgia", "serif"],
      },
      letterSpacing: {
        tightish: "-0.02em",
        tighter2: "-0.04em",
        tighter3: "-0.06em",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
