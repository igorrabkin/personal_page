import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serves this repo under /personal_page/
export default defineConfig({
  base: "/personal_page/",
  plugins: [react(), tailwindcss()],
});
