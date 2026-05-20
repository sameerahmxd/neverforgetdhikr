/**
 * Service worker registration with guards to prevent SW from running
 * inside Lovable preview iframes (which causes stale-cache and routing issues).
 */
export function registerServiceWorker() {
  if (typeof window === "undefined") return;
  if (!("serviceWorker" in navigator)) return;

  const isInIframe = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  })();

  const host = window.location.hostname;
  const isPreviewHost =
    host.includes("id-preview--") ||
    host.includes("lovableproject.com") ||
    host.includes("lovableproject-dev.com") ||
    host.startsWith("preview--");

  if (isInIframe || isPreviewHost) {
    // Clean up any previously-registered SW in preview/iframe contexts
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((r) => r.unregister());
    });
    return;
  }

  // Lazy-load workbox-window only in production-capable contexts
  import("workbox-window")
    .then(({ Workbox }) => {
      const wb = new Workbox("/sw.js");
      wb.addEventListener("waiting", () => {
        wb.messageSkipWaiting();
      });
      wb.addEventListener("controlling", () => {
        // New SW activated; reload to pick up latest assets
        window.location.reload();
      });
      wb.register().catch((err) => {
        console.warn("SW registration failed", err);
      });
    })
    .catch(() => {
      // workbox-window not available; fall back to native registration
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
}
