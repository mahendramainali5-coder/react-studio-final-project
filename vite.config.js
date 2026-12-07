import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Relative base path ensures assets work on both local dev/preview
// and GitHub Pages subpath deployments without hardcoding repo names.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
