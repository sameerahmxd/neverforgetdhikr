import { pages } from "@/lib/pages";
import { authKey, configured } from "@/lib/cloud-config";
import { Account } from "@/components/Account";
import { AppLogo } from "@/components/AppLogo";
import { Dock } from "@/components/Dock";
import { useDeviceSettings, useStorageNotice } from "@/lib/dhikr-store";
import amiri from "@fontsource/amiri/files/amiri-arabic-400-normal.woff2?url";
import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

import appCss from "../styles.css?url";
import { registerServiceWorker } from "@/lib/register-sw";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const appImage = "https://neverforgetdhikr.vercel.app/social-preview.png";
const imageDescription =
  "NeverForgetDhikr — golden prayer beads on charcoal. Remember Allah. Wherever life takes you.";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      { name: "theme-color", content: "#f6f8f6" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "NeverForgetDhikr" },
      { name: "application-name", content: "NeverForgetDhikr" },
      { title: "NeverForgetDhikr" },
      { name: "description", content: "Remember Allah. Wherever life takes you." },
      { property: "og:image", content: appImage },
      { property: "og:image:width", content: "1280" },
      { property: "og:image:height", content: "640" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:alt", content: imageDescription },
      { name: "twitter:image", content: appImage },
      { name: "twitter:image:alt", content: imageDescription },
      { property: "og:site_name", content: "NeverForgetDhikr" },
      { property: "og:title", content: "NeverForgetDhikr" },
      { property: "og:description", content: "Remember Allah. Wherever life takes you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NeverForgetDhikr" },
      { name: "twitter:description", content: "Remember Allah. Wherever life takes you." },
    ],
    links: [
      { rel: "preload", as: "font", type: "font/woff2", href: amiri, crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "icon", href: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      ...[16, 32, 48].map((size) => ({
        rel: "icon",
        href: `/tasbih-${size}.png`,
        sizes: `${size}x${size}`,
        type: "image/png",
      })),
      { rel: "icon", href: "/tasbih.svg", type: "image/svg+xml", sizes: "any" },
      { rel: "apple-touch-icon", href: "/tasbih-180.png", sizes: "180x180" },
    ],
  }),
  shellComponent: import.meta.env.MODE === "android" ? undefined : RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const nonce = useRouter().options.ssr?.nonce;
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `try {document.documentElement.dataset.theme=localStorage.getItem("dhikr-theme")||"pearl"} catch {}`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function DeviceStatus() {
  const { theme, ambient } = useDeviceSettings();
  const notice = useStorageNotice();
  useEffect(() => {
    document.documentElement.dataset.ambient = ambient === false ? "off" : "on";
  }, [ambient]);
  useEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("dhikr-theme", theme);
    } catch {
      /* Theme stays in memory */
    }
  }, [theme]);
  useEffect(() => {
    const color = document.querySelector('meta[name="theme-color"]');
    if (color)
      color.setAttribute(
        "content",
        getComputedStyle(document.documentElement).getPropertyValue("--background").trim(),
      );
  }, [theme]);
  return notice ? (
    <aside role="alert" className="bg-card text-gold px-5 py-3 text-sm">
      {notice}
    </aside>
  ) : null;
}

let processingCallback = false;
function RootComponent() {
  const path = useLocation({ select: (location) => location.pathname });
  // Keep the choice in this document only. A fresh deep link needs its own
  // entry decision, while client-side navigation keeps the original choice.
  const [entered, setEntered] = useState(false);
  const enter = useCallback(() => setEntered(true), []);
  const route = path.replace(/\/+$/, "").toLowerCase();
  const isPublic = route === "/auth/callback" || Object.hasOwn(pages, route.slice(1));
  const showWelcome = configured && !entered && !isPublic;
  useEffect(() => {
    const leave = () => setEntered(false);
    window.addEventListener("dhikr:signed-out", leave);
    return () => window.removeEventListener("dhikr:signed-out", leave);
  }, []);

  useEffect(() => {
    if (import.meta.env.PROD && import.meta.env.MODE !== "android") registerServiceWorker();
    // Supabase may fall back to the site root when an email redirect is restricted.
    if (processingCallback) return;
    const params = new URLSearchParams(location.search);
    const code = params.get("code");
    const failed = params.has("error") || location.hash.startsWith("#error=");
    if (
      import.meta.env.MODE !== "android" &&
      ["/auth/callback", "/", "/settings"].includes(location.pathname) &&
      (location.pathname === "/auth/callback" || code || failed)
    ) {
      processingCallback = true;
      history.replaceState(history.state, "", location.pathname);
      if (!code || failed || !configured) {
        location.replace("/settings#auth-error");
        return;
      }
      void import("@/lib/cloud")
        .then((c) => c.finishLogin(code))
        .then(() => {
          const key = authKey + "-delete-return";
          const expires = Number(sessionStorage.getItem(key));
          sessionStorage.removeItem(key);
          location.replace(
            expires > Date.now() && sessionStorage.getItem(authKey + "-deletion")
              ? "/delete-account#confirm"
              : "/settings#signed-in",
          );
        })
        .catch(() => location.replace("/settings#auth-error"));
      return;
    }
    try {
      if (configured && localStorage.getItem(authKey)) {
        void import("@/lib/progress-sync")
          .then((m) => m.startSync())
          .catch(() => {
            /* Retry in Settings. */
          });
      }
    } catch {
      /* Guests can count even without browser storage. */
    }
  }, []);

  return (
    <>
      <div className="sky" aria-hidden="true">
        <div className="mist" />
        <div className="ridge" />
      </div>
      {import.meta.env.MODE !== "android" && (
        <div className="splash" aria-hidden="true">
          <AppLogo />
        </div>
      )}
      <DeviceStatus />
      {showWelcome ? (
        <main className="welcome">
          <div className="welcome-content">
            <header>
              <AppLogo />
              <h1>NeverForgetDhikr</h1>
              <p>Remember Allah. Wherever life takes you.</p>
            </header>
            <Account onEnter={enter} />
            <p className="welcome-note">
              Guests keep their progress on this device. Sign in to sync across devices.
            </p>
          </div>
        </main>
      ) : (
        <>
          <Outlet />
          <Dock />
        </>
      )}
    </>
  );
}
