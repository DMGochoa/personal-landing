import type { Config } from "tailwindcss";

// Palette drawn from Colombian road signs (green) and licence plates (yellow).
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#13231d",
        slate: "#4a5d55",
        sign: "#0b4f3c",
        plate: "#ffcf00",
        mist: "#edf3f0",
        road: "#c3d1ca",
      },
      fontFamily: {
        sans: ["Overpass Variable", "Overpass", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
