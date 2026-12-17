import { createHash } from "node:crypto";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      VitePWA({
        registerType: "autoUpdate",
        // Nitro emits browser assets here for the Cloudflare build.
        outDir: ".output/public",
        injectRegister: null,
        devOptions: { enabled: false },
        manifest: false,
        workbox: {
          // Each SSR route has its own hydration data. Cache its shell with the
          // matching asset revision, even if the user has only visited the counter.
          clientsClaim: true,
          manifestTransforms: [
            async (entries) => {
              const revision = createHash("sha256").update(JSON.stringify(entries)).digest("hex");
              const routes = ["/", "/library", "/names", "/duas", "/settings", "/stats"];
              return {
                manifest: [...entries, ...routes.map((url) => ({ url, revision, size: 0 }))],
                warnings: [],
              };
            },
          ],
          navigateFallback: null,
          globPatterns: ["**/*.{js,css,html,svg,png,ico,woff,woff2,json}"],
          runtimeCaching: [
            {
              urlPattern: ({ request, url }) =>
                request.mode === "navigate" && !/^\/(api|~oauth)/.test(url.pathname),
              handler: "NetworkFirst",
              options: {
                cacheName: "html",
                networkTimeoutSeconds: 3,
                expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 30 },
              },
            },
            {
              urlPattern: ({ request }) =>
                ["style", "script", "worker"].includes(request.destination),
              handler: "StaleWhileRevalidate",
              options: { cacheName: "assets" },
            },
            {
              urlPattern: ({ request }) => ["image", "font"].includes(request.destination),
              handler: "CacheFirst",
              options: {
                cacheName: "media",
                expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 60 },
              },
            },
          ],
        },
      }),
    ],
  },
});
