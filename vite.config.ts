import { createHash } from "node:crypto";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

// The Lovable wrapper already installs TanStack Start, React, Tailwind and Nitro.
const cloudflare =
  process.env.DHIKR_TARGET === "cloudflare" ||
  process.env.LOVABLE_SANDBOX === "1" ||
  !!process.env.DEV_SERVER__PROJECT_PATH;
const vercel = {
  preset: "vercel",
  vercel: {
    functions: { runtime: "nodejs24.x" },
    config: {
      routes: [
        {
          src: "/(.*)",
          continue: true,
          headers: {
            "X-Content-Type-Options": "nosniff",
            "X-Frame-Options": "DENY",
            "Referrer-Policy": "strict-origin-when-cross-origin",
            "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
            "Strict-Transport-Security": "max-age=31536000",
          },
        },
        {
          src: "/auth/callback",
          continue: true,
          headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" },
        },
        {
          src: "/(sw[.]js|manifest[.]json|favicon[.]ico|tasbih[^/]*[.](png|svg)|social-preview[.]png)",
          continue: true,
          headers: { "Cache-Control": "public, max-age=0, must-revalidate" },
        },
      ],
    },
  },
};
export default defineConfig({
  nitro: cloudflare ? { preset: "cloudflare-module" } : vercel,
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    // Lovable embeds Cloudflare previews inside its editor.
    define: { "import.meta.env.DHIKR_VERCEL": JSON.stringify(!cloudflare) },
    plugins: [
      VitePWA({
        registerType: "autoUpdate",
        outDir: cloudflare ? ".output/public" : ".vercel/output/static",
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
              const routes = [
                "/",
                "/library",
                "/names",
                "/duas",
                "/settings",
                "/stats",
                "/privacy",
                "/terms",
                "/disclaimer",
                "/about",
                "/contact",
                "/delete-account",
                "/sources",
                "/credits",
              ];
              return {
                manifest: [...entries, ...routes.map((url) => ({ url, revision, size: 0 }))],
                warnings: [],
              };
            },
          ],
          navigateFallback: null,
          // Link previews fetch the banner directly. Keep it out of the offline download.
          globIgnores: ["**/node_modules/**/*", "**/social-preview.png"],
          globPatterns: ["**/*.{js,css,html,svg,png,ico,woff,woff2,json}"],
          runtimeCaching: [
            {
              urlPattern: ({ request, url }) =>
                request.mode === "navigate" &&
                url.pathname !== "/auth/callback" &&
                !url.searchParams.has("code") &&
                !url.searchParams.has("error") &&
                !/^\/(api|~oauth)/.test(url.pathname),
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
