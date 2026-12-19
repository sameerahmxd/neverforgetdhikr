import { Capacitor, registerPlugin, type Plugin } from "@capacitor/core";
import { connectDevice, type Device } from "../src/lib/device";
import { authKey, configured } from "../src/lib/cloud-config";
import { consumeReturn, pendingKey, type Pending } from "../src/lib/native-auth";

interface Native extends Device, Plugin {
  bars(data: { light: boolean; color: number }): Promise<void>;
  interceptBack(data: { enabled: boolean }): Promise<void>;
}

export function installDevice(goHome: () => void) {
  try {
    document.documentElement.dataset.theme = localStorage.getItem("dhikr-theme") || "pearl";
  } catch {
    /* In-memory mode. */
  }
  if (Capacitor.getPlatform() !== "android") return;
  const native = registerPlugin<Native>("DhikrDevice");
  connectDevice(native);
  const html = document.documentElement;
  function bars() {
    const style = getComputedStyle(html);
    const color = style.getPropertyValue("--background").trim();
    void native.bars({
      light: style.colorScheme !== "dark",
      color: parseInt(color.slice(1), 16) || 0,
    });
  }
  bars();
  new MutationObserver(bars).observe(html, { attributes: true, attributeFilter: ["data-theme"] });

  // Leave the root callback disabled so Android can animate predictive back to home.
  const overlay =
    '[role="dialog"][data-state="open"],.exit-focus,[aria-label="Back to library"],details[open]';
  let intercept = false;
  function updateBack() {
    const enabled = location.pathname !== "/" || !!document.querySelector(overlay);
    if (enabled !== intercept) {
      intercept = enabled;
      void native.interceptBack({ enabled });
    }
  }
  void native.addListener("back", () => {
    if (document.querySelector('[role="dialog"][data-state="open"]')) {
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
      );
      return;
    }
    const close = document.querySelector<HTMLElement>(
      '.exit-focus,[aria-label="Back to library"],details[open] summary',
    );
    if (close) close.click();
    else if (history.state?.__TSR_index > 0) history.back();
    else goHome();
  });
  // Text nodes change with every count. Only structural changes affect back handling.
  new MutationObserver((records) => {
    if (
      records.some(
        (r) =>
          r.type === "attributes" ||
          [...r.addedNodes, ...r.removedNodes].some((node) => node.nodeType === Node.ELEMENT_NODE),
      )
    )
      updateBack();
  }).observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["open", "data-state"],
  });
  document.addEventListener(
    "click",
    (e) => {
      const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.origin === location.origin ||
        link.protocol !== "https:"
      )
        return;
      e.preventDefault();
      void native.browse({ url: link.href }).catch(() => window.alert("No browser is available."));
    },
    true,
  );

  if (!configured) return;
  void native.addListener("callback", async ({ url }: { url: string }) => {
    const result = consumeReturn(url, localStorage);
    if (!result) return;
    try {
      if (!result.code) throw Error();
      const cloud = await import("../src/lib/cloud");
      await cloud.finishLogin(result.code);
      const deletion =
        result.purpose === "delete" &&
        sessionStorage.getItem(authKey + "-deletion") &&
        Number(sessionStorage.getItem(authKey + "-delete-return")) > Date.now();
      sessionStorage.removeItem(authKey + "-delete-return");
      location.replace(
        deletion
          ? "/delete-account#confirm"
          : result.purpose === "login"
            ? result.path
            : "/settings#signed-in",
      );
    } catch {
      location.replace("/settings#auth-error");
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    // A user can return via Back. Leave a brief window for an incoming browser intent.
    setTimeout(() => {
      if (document.hidden) return;
      try {
        const pending: Pending | null = JSON.parse(localStorage.getItem(pendingKey) ?? "null");
        if (pending && (pending.purpose === "login" || pending.purpose === "delete")) {
          localStorage.removeItem(pendingKey);
          window.dispatchEvent(new Event("dhikr:auth-cancelled"));
        }
      } catch {
        /* Storage unavailable. */
      }
    }, 1500);
  });
}
