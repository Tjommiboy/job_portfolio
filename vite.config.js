import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/", // default for Netlify

  // Settings for the tests (npm test). Vitest reads them from this file.
  test: {
    environment: "jsdom", // a fake browser, so components can be drawn in Node
    setupFiles: "./src/test/setup.js",
    css: false,
  },
});
