import * as cloud from "./cloud";
import { getProgress, restoreSession, subscribe, type AppState } from "./dhikr-store";
import { exportBackup } from "./persistence";
import { reconcileConflict, syncPlan, type Checkpoint } from "./sync-plan";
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
let queued = false;
let lastState: AppState | undefined;
let lastDigest: Promise<string> | undefined;
function fingerprint(state: AppState) {
  if (state !== lastState) {
    lastState = state;
    lastDigest = digest(state);
  }
  return lastDigest!;
}
let timer: number | undefined;
function schedule(delay = 1600) {
  if (!owner || document.hidden || !navigator.onLine) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    timer = undefined;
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
    queued = false;
    lastState = undefined;
    lastDigest = undefined;
    window.clearTimeout(timer);
    report({ copy: undefined, enabled: false, status: "off", busy: false });
    if (owner) {
      if (navigator.onLine) schedule(0);
      else report({ status: "waiting" });
    }
  });
  subscribe(() => {
    if (view.enabled && view.status !== "conflict") schedule();
  });
  window.addEventListener("online", () => schedule(0));
  window.addEventListener("focus", () => {
    if (view.enabled || view.status === "waiting") schedule(200);
  });
  window.addEventListener("storage", (e) => {
    if (e.key === key) schedule(100);
  });
  document.addEventListener("visibilitychange", () => {
    window.clearTimeout(timer);
    if (!document.hidden) schedule(100);
  });
}

export async function run(action: Action, expectedOwner?: string) {
  const id = owner;
  if (!id || (expectedOwner && id !== expectedOwner)) return;
  if (view.busy) {
    if (action === "refresh") queued = true;
    return;
  }
  window.clearTimeout(timer);
  timer = undefined;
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
    let hash = await fingerprint(local);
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
    if (plan === "conflict" && copy) {
      const remote = await cloud.download(id, copy);
      const match = reconcileConflict(hash, await digest(remote));
      if (!unchanged()) return;
      if (match === "conflict") {
        report({ copy, status: "conflict" });
        return;
      }
    } else if (plan === "upload") {
      copy = await cloud.upload(id, local, copy);
    } else if (plan === "download" && copy) {
      const incoming = await cloud.download(id, copy);
      hash = await digest(incoming);
      if (!unchanged() || !restoreSession(incoming, local)) throw Error();
    } else {
      report({ copy, status: "current" });
      return;
    }
    if (!unchanged() || !copy) return;
    localStorage.setItem(key, JSON.stringify({ owner: id, revision: copy.revision, digest: hash }));
    report({ copy, enabled: true, status: "current" });
    if (local !== getProgress()) schedule();
  } catch {
    if (valid()) report({ status: "waiting", copy: undefined });
  } finally {
    if (valid()) {
      report({ busy: false });
      if (queued) schedule(500);
      else if (view.status === "waiting") schedule(30000);
      else if (view.enabled && view.status === "current") {
        // Keep any earlier debounce scheduled by taps during a request.
        if (timer === undefined) schedule(120000);
      }
      queued = false;
    }
  }
}
