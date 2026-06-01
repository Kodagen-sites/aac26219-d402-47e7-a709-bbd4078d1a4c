import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Olive & Camel — locked palette (bg/surface/accent/contrast)
        bg: "#F4EFE3",          // warm cream page base
        surface: "#D9C394",     // camel
        primary: "#8A8348",     // olive (accent / CTAs / labels)
        accent: "#D9C394",      // camel alias
        "bg-contrast": "#48421F", // deep olive-brown (dark sections, text)
        ink: "#2E2A18",         // near-black warm ink for body text on cream
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
