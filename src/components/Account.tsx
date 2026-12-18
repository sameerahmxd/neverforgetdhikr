import { useEffect, useRef, useState } from "react";
import { Cloud, CloudDownload, CloudUpload } from "lucide-react";
import { authKey } from "@/lib/cloud-config";
import type { Copy } from "@/lib/cloud";
import { restoreSession, useDhikrStore } from "@/lib/dhikr-store";

type Identity = { id: string; email?: string };
const unavailable =
  "Couldn’t connect. Check your connection and try again. Your device data is safe.";

export function Account() {
  const { state, ready } = useDhikrStore();
  const [user, setUser] = useState<Identity | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [copy, setCopy] = useState<Copy | null | undefined>();
  const active = useRef(true);
  const owner = useRef<string | null>(null);
  useEffect(() => {
    active.current = true;
    let disposed = false;
    let unsubscribe: (() => void) | undefined;
    async function initialize() {
      const params = new URLSearchParams(location.search);
      const code = params.get("code");
      const failed = params.has("error") || location.hash.startsWith("#error=");
      if (code || failed) history.replaceState(history.state, "", location.pathname);
      if (failed) setMessage("Google sign-in was cancelled or declined.");
      if (!code && !localStorage.getItem(authKey)) return;
      setBusy(true);
      const cloud = await import("@/lib/cloud");
      if (code) await cloud.finishLogin(code);
      if (disposed) return;
      const { data } = cloud.client.auth.onAuthStateChange((_, session) => {
        if (disposed) return;
        const next = session?.user ?? null;
        if (owner.current !== next?.id) {
          owner.current = next?.id ?? null;
          setCopy(undefined);
          setUser(next);
          setMessage("");
        }
      });
      unsubscribe = () => data.subscription.unsubscribe();
    }
    initialize()
      .catch(() => {
        if (!disposed) setMessage("Sign-in couldn’t finish. Please try again.");
      })
      .finally(() => {
        if (!disposed) setBusy(false);
      });
    return () => {
      disposed = true;
      active.current = false;
      unsubscribe?.();
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    import("@/lib/cloud")
      .then((cloud) => cloud.inspect(user.id))
      .then((value) => {
        if (!cancelled) setCopy(value);
      })
      .catch(() => {
        if (!cancelled) setMessage(unavailable);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  async function signIn() {
    setBusy(true);
    setMessage("");
    try {
      if (!navigator.onLine) throw Error();
      localStorage.getItem(authKey);
      const cloud = await import("@/lib/cloud");
      if (!(await cloud.google()))
        setMessage("Google sign-in isn’t enabled yet. You can keep using this device.");
    } catch {
      setMessage(unavailable);
    } finally {
      setBusy(false);
    }
  }

  async function perform(action: "save" | "load" | "refresh" | "remove" | "logout") {
    if (!user || busy) return;
    const id = user.id;
    const current = () => active.current && owner.current === id;
    setBusy(true);
    setMessage("");
    try {
      const cloud = await import("@/lib/cloud");
      if (!current()) return;
      if (action === "logout") {
        const { error } = await cloud.client.auth.signOut({ scope: "local" });
        if (error) throw error;
        return;
      }
      if (action === "refresh") {
        const value = await cloud.inspect(id);
        if (current()) setCopy(value);
        return;
      }
      if (copy === undefined) return;
      if (action === "save") {
        if (
          !window.confirm(
            "Save this device’s progress, history, favorites, custom packs and settings to " +
              user.email +
              "?" +
              (copy ? " This replaces your previous cloud copy." : ""),
          )
        )
          return;
        const saved = await cloud.upload(id, state, copy);
        if (current()) {
          setCopy(saved);
          setMessage("Saved. On your other device, choose Restore here.");
        }
      } else if (copy && action === "load") {
        const saved = await cloud.download(id, copy);
        if (
          !current() ||
          !window.confirm(
            "Replace progress and settings on this device with the cloud copy? Counts will not be added together. Export a JSON backup first if you need both.",
          )
        )
          return;
        setMessage(
          restoreSession(saved, state)
            ? "Restored on this device."
            : "Your progress changed or couldn’t be saved. Please try again.",
        );
      } else if (
        copy &&
        action === "remove" &&
        window.confirm("Delete your cloud copy? Your local progress will stay on this device.")
      ) {
        await cloud.remove(id, copy);
        if (current()) {
          setCopy(null);
          setMessage("Cloud copy deleted.");
        }
      }
    } catch {
      if (current()) {
        if (action !== "logout") setCopy(undefined);
        setMessage(
          action === "logout"
            ? "Couldn’t sign out. Check your connection and try again."
            : "Couldn’t sync. Check your connection and refresh the cloud copy before retrying.",
        );
      }
    } finally {
      if (active.current) setBusy(false);
    }
  }
  return (
    <section className="account" aria-labelledby="account-title">
      <div className="flex items-center gap-2 mb-2">
        <Cloud size={20} aria-hidden="true" className="text-primary" />
        <h2 id="account-title" style={{ marginBottom: 0 }}>
          Account
        </h2>
      </div>
      {user ? (
        <>
          <p className="text-sm break-all">{user.email}</p>
          <p className="text-sm text-muted-foreground mt-2">
            Sync manually between devices. Signing out keeps local data here.
          </p>
          <p className="text-sm mt-3">
            {copy
              ? "Cloud copy · " + new Date(copy.updated_at).toLocaleString()
              : copy === null
                ? "No cloud copy yet."
                : "Refresh to check your cloud copy."}
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            <button
              className="primary-account"
              disabled={busy || !ready || copy === undefined}
              onClick={() => perform("save")}
            >
              <CloudUpload size={17} />
              Save to cloud
            </button>
            {copy && (
              <button disabled={busy || !ready} onClick={() => perform("load")}>
                <CloudDownload size={17} />
                Restore here
              </button>
            )}
            <button disabled={busy} onClick={() => perform("refresh")}>
              Refresh
            </button>
            {copy && (
              <button disabled={busy} onClick={() => perform("remove")}>
                Delete cloud copy
              </button>
            )}
            <button disabled={busy} onClick={() => perform("logout")}>
              Sign out
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            Sign in to transfer your progress between devices. Your data stays here until you choose
            to save it to the cloud.
          </p>
          <button className="primary-account w-full mt-3" disabled={busy} onClick={signIn}>
            Continue with Google
          </button>
        </>
      )}
      <p role="status" className="text-sm mt-2 empty:hidden">
        {busy ? "Connecting…" : message}
      </p>
    </section>
  );
}
