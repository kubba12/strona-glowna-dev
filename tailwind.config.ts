import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#05070d",
        ink: "#07111f",
        steel: "#8da2bd",
        electric: "#38bdf8",
        glacier: "#a7f3ff"
      },
      boxShadow: {
        glow: "0 0 42px rgba(56, 189, 248, 0.22)",
        "glow-soft": "0 24px 80px rgba(14, 165, 233, 0.16)"
      },
      backgroundImage: {
        "calantris-radial":
          "radial-gradient(circle at top left, rgba(56, 189, 248, 0.28), transparent 32%), radial-gradient(circle at 80% 15%, rgba(59, 130, 246, 0.22), transparent 28%), linear-gradient(135deg, #030712 0%, #07111f 48%, #020617 100%)"
      }
    }
  },
  plugins: []
};

export default config;
