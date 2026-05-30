import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0a0118",
        surface: "#160626",
        ink: "#f5f3ff",
        muted: "#a78bfa",
        primary: "#a855f7",
        secondary: "#f59e0b",
        good: "#22c55e",
        bad: "#ef4444",
        accent: "#06b6d4",
      },
      boxShadow: {
        glow: "0 0 24px rgba(168, 85, 247, 0.45)",
        glowAmber: "0 0 24px rgba(245, 158, 11, 0.45)",
        glowGreen: "0 0 24px rgba(34, 197, 94, 0.45)",
      },
      fontFamily: {
        display: ["ui-rounded", "system-ui", "sans-serif"],
      },
      animation: {
        wiggle: "wiggle 0.6s ease-in-out infinite",
        pulseSoft: "pulseSoft 2.5s ease-in-out infinite",
        floaty: "floaty 4s ease-in-out infinite",
      },
      keyframes: {
        wiggle: {
          "0%,100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        pulseSoft: {
          "0%,100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.04)", opacity: "0.92" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
