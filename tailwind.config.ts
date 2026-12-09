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
        retro: {
          dark: "#0a0a1a",
          darker: "#060612",
          card: "#12122a",
          border: "#1e1e3a",
        },
        neon: {
          blue: "#00d4ff",
          purple: "#8b5cf6",
          pink: "#c026d3",
        },
        text: {
          dark: "#e2e8f0",
          medium: "#94a3b8",
        },
      },
      fontFamily: {
        // Orbitron solo per il logo; titoli, bottoni e testo usano font leggibili.
        logo: ["'Orbitron'", "system-ui", "sans-serif"],
        heading: ["'Space Grotesk'", "'Inter'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
