import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Bundles the games in ./games into media/games/games.js (+ style.css)
export default defineConfig({
  plugins: [react()],
  define: { "process.env.NODE_ENV": '"production"' },
  build: {
    lib: { entry: "src/main.tsx", name: "FunGames", formats: ["iife"], fileName: () => "games.js" },
    outDir: "../media/games",
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: { output: { assetFileNames: "style[extname]" } }
  }
});
