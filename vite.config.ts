import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Vite config tuned for a Tauri desktop frontend:
// fixed dev port, no auto-open, and a resolvable "@/" import alias.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
  },
  envPrefix: ["VITE_", "TAURI_"],
  build: {
    target: "esnext",
    outDir: "dist",
  },
});
