import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base works on any GitHub Pages repo URL (e.g. /npm-packages/) or Vercel/Netlify
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      // Workaround for react-use-localstate@1.2.0's missing dist/index.mjs (fixed in 1.3.0)
      "react-use-localstate": fileURLToPath(
        new URL("./node_modules/react-use-localstate/dist/index.js", import.meta.url)
      ),
    },
  },
});
