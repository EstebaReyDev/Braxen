import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#080b14",
        card: "#0f1425",
        line: "#233157",
        muted: "#adb8d8",
        accent: "#4f7cff",
        accentStrong: "#7c4dff",
      },
      boxShadow: {
        glow: "0 20px 50px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
