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
      backgroundImage: {
        // Light falls from the upper right, where the map is.
        "sign-lit": "radial-gradient(120% 140% at 78% 0%, #17705a 0%, #0b4f3c 45%, #06352a 100%)",
      },
      boxShadow: {
        sheet: "0 1px 2px rgba(6,53,42,.08), 0 12px 24px -8px rgba(6,53,42,.14), 0 40px 80px -24px rgba(6,53,42,.28)",
        raised: "0 1px 2px rgba(6,53,42,.10), 0 8px 20px -8px rgba(6,53,42,.20)",
      },
      fontFamily: {
        sans: ["Overpass Variable", "Overpass", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
