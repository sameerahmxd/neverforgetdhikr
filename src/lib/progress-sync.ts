import * as cloud from "./cloud";
import { getProgress, restoreSession, subscribe, type AppState } from "./dhikr-store";
import { exportBackup } from "./persistence";
import { syncPlan, type Checkpoint } from "./sync-plan";
import { authKey } from "./cloud-config";

const key = authKey + "-sync";
type Status = "off" | "checking" | "current" | "conflict" | "waiting" | "removed";
export type Action = "refresh" | "save" | "load" | "remove" | "pause";
type View = { copy?: cloud.Copy | null; status: Status; busy: boolean; enabled: boolean };
let view: View = { status: "off", busy: false, enabled: false };
const listeners = new Set<() => void>();
export const getView = () => view;
export function listen(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
function report(patch: Partial<View>) {
  view = { ...view, ...patch };
  listeners.forEach((fn) => fn());
}
function checkpoint(id: string) {
  const saved: Checkpoint | null = JSON.parse(localStorage.getItem(key) ?? "null");
  return saved?.owner === id && saved.digest && saved.revision ? saved : null;
}
async function digest(state: AppState) {
  const raw = new TextEncoder().encode(exportBackup(state));
  const bytes = await crypto.subtle.digest("SHA-256", raw);
  return Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, "0")).join("");
}
let owner: string | null = null;
let sequence = 0;
let started = false;
let timer: number | undefined;
function schedule(delay = 1600) {
  if (!owner) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    void run("refresh");
  }, delay);
}
export function startSync() {
  if (started) return;
  started = true;
  cloud.client.auth.onAuthStateChange((event, session) => {
    const next = session?.user.id ?? null;
    if (event === "SIGNED_OUT") {
      window.dispatchEvent(new Event("dhikr:signed-out"));
      localStorage.removeItem(key);
    }
    if (owner === next) return;
    owner = next;
    sequence++;
    window.clearTimeout(timer);
    report({ copy: undefined, enabled: false, status: "off", busy: false });
    if (owner) schedule(0);
  });
  subscribe(() => {
    if (view.enabled) schedule();
  });
  window.addEventListener("online", () => schedule(0));
  window.addEventListener("focus", () => {
    if (view.enabled) schedule(200);
  });
  window.addEventListener("storage", (e) => {
    if (e.key === key) schedule(100);
  });
  document.addEventListener("visibilitychange", () => {
    if (view.enabled) schedule(0);
  });
  window.setInterval(() => {
    if (owner && !document.hidden && (view.enabled || view.status === "waiting"))
      void run("refresh");
  }, 30000);
}

export async function run(action: Action, expectedOwner?: string) {
  const id = owner;
  if (!id || (expectedOwner && id !== expectedOwner) || view.busy) return;
  const ticket = ++sequence;
  const valid = () => ticket === sequence && owner === id;
  const previous = view.copy;
  report({ busy: true });
  try {
    if (action === "pause") {
      localStorage.removeItem(key);
      report({ enabled: false, status: "off" });
      return;
    }
    const raw = localStorage.getItem(key);
    const base = checkpoint(id);
    const unchanged = () => valid() && localStorage.getItem(key) === raw;
    report({ enabled: !!base });
    if (!navigator.onLine) throw Error();
    const local = getProgress();
    if (!local) throw Error();
    let copy = action === "refresh" ? await cloud.inspect(id) : previous;
    if (!unchanged() || copy === undefined) return;
    if (action === "remove" && copy) {
      await cloud.remove(id, copy);
      if (!unchanged()) return;
      localStorage.removeItem(key);
      report({ copy: null, status: "removed", enabled: false });
      return;
    }
    if (!base && action === "refresh") {
      report({ copy, status: "off" });
      return;
    }
    let hash = await digest(local);
    if (!unchanged()) return;
    const plan =
      action === "save"
        ? "upload"
        : action === "load"
          ? "download"
          : syncPlan(id, base, hash, copy?.revision ?? null);
    if (plan === "removed") {
      localStorage.removeItem(key);
      report({ copy: null, enabled: false, status: "removed" });
      return;
    }
    if (plan === "upload") {
      copy = await cloud.upload(id, local, copy);
    } else if (plan === "download" && copy) {
      const incoming = await cloud.download(id, copy);
      hash = await digest(incoming);
      if (!unchanged() || !restoreSession(incoming, local)) throw Error();
    } else {
      report({ copy, status: plan === "conflict" ? "conflict" : "current" });
      return;
    }
    if (!unchanged() || !copy) return;
    localStorage.setItem(key, JSON.stringify({ owner: id, revision: copy.revision, digest: hash }));
    report({ copy, enabled: true, status: "current" });
    if (local !== getProgress()) schedule();
  } catch {
    if (valid()) report({ status: "waiting", copy: undefined });
  } finally {
    if (valid()) report({ busy: false });
  }
}
