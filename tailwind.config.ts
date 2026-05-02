import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1f2933",
        paper: "#f7f3ea",
        clay: "#b46a55",
        moss: "#4f6f52",
        steel: "#52677a",
        line: "#d8d0c2",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(31, 41, 51, 0.10)",
      },
    },
  },
  plugins: [],
} satisfies Config;

