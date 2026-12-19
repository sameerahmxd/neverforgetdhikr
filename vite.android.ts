import { resolve } from "node:path";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Use the checked-in route tree directly. Android has no Nitro server.
export default defineConfig({
  root: "mobile",
  publicDir: resolve("public"),
  envDir: resolve("."),
  resolve: { alias: { "@": resolve("src") } },
  plugins: [
    tanstackRouter({
      routesDirectory: resolve("src/routes"),
      generatedRouteTree: resolve(".tanstack/android-tree.gen.ts"),
      autoCodeSplitting: true,
    }),
    react(),
    tailwind(),
  ],
  build: { outDir: resolve("dist/android"), emptyOutDir: true },
});
