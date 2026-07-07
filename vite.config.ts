import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Deployed to GitHub Pages under /rajeev-portfolio/; dev stays at root.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/rajeev-portfolio/" : "/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
