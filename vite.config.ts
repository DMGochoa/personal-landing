import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // One HTML per page, so each has its own title and link preview.
      input: ["index.html", "projects/smart-city-cameras/index.html"],
    },
  },
});
