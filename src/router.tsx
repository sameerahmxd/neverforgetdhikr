import { configured, projectUrl } from "@/lib/cloud-config";
import { createIsomorphicFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// TanStack carries this request's nonce into its streamed scripts and hydration.
const documentNonce = createIsomorphicFn().server(() => {
  if (!import.meta.env.PROD || !import.meta.env.DHIKR_VERCEL) return;
  setResponseHeader("Referrer-Policy", "no-referrer");
  const nonce = crypto.randomUUID().replaceAll("-", "");
  setResponseHeader(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      `script-src 'self' 'nonce-${nonce}'`,
      "style-src 'self' 'unsafe-inline'",
      `connect-src 'self' ${configured ? projectUrl : ""}`,
      "img-src 'self' data: blob:",
      "object-src 'none'",
      "base-uri 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "worker-src 'self'",
    ].join("; "),
  );
  return nonce;
});
export const getRouter = () => {
  const router = createRouter({
    routeTree,
    defaultPendingMs: 250,
    defaultPendingMinMs: 150,
    defaultPendingComponent: () => (
      <div className="page pending" role="status" aria-label="Loading page">
        <i />
        <i />
        <i />
      </div>
    ),
    ssr: { nonce: documentNonce() },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
