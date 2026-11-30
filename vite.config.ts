import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative base so the build works at /SHServices.github.io/ or on a custom domain.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
