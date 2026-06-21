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
        primary: "#f59e0b",
        background: "#0f172a",
        surface: "#1e293b",
        accent: "#334155",
        text: "#f8fafc",
        textMuted: "#94a3b8",
      },
    },
  },
  plugins: [],
};
export default config;
