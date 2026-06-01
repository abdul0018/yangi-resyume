import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const isRootBuild = !process.cwd().endsWith("admin");

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: isRootBuild ? "/admin/" : "/",
  build: {
    outDir: isRootBuild ? "../dist/admin" : "dist",
    emptyOutDir: true
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
    hmr: false
  }
});
