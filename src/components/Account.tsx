import { pendingKey } from "@/lib/native-auth";
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Cloud, Mail, UserRound } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { configured, authKey } from "@/lib/cloud-config";
import type { Action } from "@/lib/progress-sync";

type Mode = "options" | "login" | "signup" | "recover" | "password" | "profile";
type Sync = ReturnType<typeof import("@/lib/progress-sync").getView>;
const offline = "Couldn’t connect. Check your connection and try again. Local data is safe.";
const titles = {
  login: "Sign in",
  signup: "Create account",
  recover: "Send reset link",
  password: "Update password",
  profile: "Save name",
  options: "",
};
const messages = {
  off: "Choose a starting copy to enable automatic sync.",
  current: "Automatic sync is on. Changes sync when online.",
  conflict:
    "Both devices changed. Sync paused. Export a backup before choosing which copy to keep.",
  waiting: "Sync pending. Check your connection and refresh. Your device copy is safe.",
  removed: "Cloud copy removed. Sync is off.",
  checking: "Checking progress…",
};
export function Account({ onEnter }: { onEnter?: () => void }) {
  const [user, setUser] = useState<User | null>(null);
  const [mode, setMode] = useState<Mode>("options");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [sync, setSync] = useState<Sync>();
  const [started, setStarted] = useState(false);
  useEffect(() => {
    function cancelled() {
      setMessage("Sign-in cancelled. You can try again or continue as a guest.");
    }
    window.addEventListener("dhikr:auth-cancelled", cancelled);
    return () => window.removeEventListener("dhikr:auth-cancelled", cancelled);
  }, []);
  useEffect(() => {
    try {
      const result = location.hash;
      if (result === "#auth-error" || (!onEnter && result === "#signed-in")) {
        history.replaceState(history.state, "", location.pathname);
        if (result === "#auth-error")
          setMessage("Sign-in didn’t finish. Try again or request a new email link.");
        if (result === "#signed-in" && localStorage.getItem(authKey + "-recovery")) {
          localStorage.removeItem(authKey + "-recovery");
          setMode("password");
        }
      }
      if (localStorage.getItem(authKey)) setStarted(true);
    } catch {
      setMessage("Allow browser storage to sign in.");
    }
  }, [onEnter]);
  useEffect(() => {
    if (!started || !configured) return;
    let disposed = false;
    let stop: (() => void) | undefined;
    Promise.all([import("@/lib/cloud"), import("@/lib/progress-sync")])
      .then(([cloud, worker]) => {
        if (disposed) return;
        worker.startSync();
        const refresh = () => setSync(worker.getView());
        const unsubscribe = worker.listen(refresh);
        refresh();
        const { data } = cloud.client.auth.onAuthStateChange((event, session) => {
          if (disposed) return;
          setUser(session?.user ?? null);
          if (event === "SIGNED_OUT") {
            setMode("options");
            setEmail("");
            setMessage("");
          }
        });
        stop = () => {
          unsubscribe();
          data.subscription.unsubscribe();
        };
      })
      .catch(() => {
        if (!disposed) setMessage(offline);
      });
    return () => {
      disposed = true;
      stop?.();
    };
  }, [started]);

  useEffect(() => {
    if (user) onEnter?.();
  }, [user, onEnter]);

  function change(next: Mode) {
    setMessage("");
    setMode(next);
  }
  async function authenticate(action: Mode | "google" | "logout", form?: FormData) {
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      if (!navigator.onLine) throw Error();
      localStorage.getItem(authKey);
      setStarted(true);
      const cloud = await import("@/lib/cloud");
      const auth = cloud.client.auth;
      const address = email.trim();
      const password = String(form?.get("password") ?? "");
      localStorage.removeItem(pendingKey);
      if (action !== "recover") localStorage.removeItem(authKey + "-recovery");
      if (action === "google") {
        if (!(await cloud.google())) setMessage("Google is unavailable. Try email instead.");
      } else if (action === "logout") {
        const { error } = await auth.signOut({ scope: "local" });
        if (error) throw error;
        setUser(null);
      } else if (action === "login") {
        const { error } = await auth.signInWithPassword({ email: address, password });
        if (error)
          setMessage(
            error.code === "email_not_confirmed"
              ? "Confirm your email before signing in."
              : "Check your email and password and try again.",
          );
        else change("options");
      } else if (action === "signup") {
        const { data, error } = await auth.signUp({
          email: address,
          password,
          options: { emailRedirectTo: cloud.callbackUrl("signup") },
        });
        if (error)
          setMessage(
            error.status === 429
              ? "Please wait before requesting another email."
              : "Couldn’t create an account. Check your email and choose a stronger password.",
          );
        else if (!data.session) {
          change("login");
          setMessage("Check your email. Open the confirmation link on this device, then sign in.");
        } else change("options");
      } else if (action === "recover") {
        const { error } = await auth.resetPasswordForEmail(address, {
          redirectTo: cloud.callbackUrl("recover"),
        });
        if (error) throw error;
        localStorage.setItem(authKey + "-recovery", "1");
        change("login");
        setMessage("If the account exists, open the reset link on this device.");
      } else {
        const { error } = await auth.updateUser(
          action === "profile"
            ? { data: { full_name: String(form?.get("name") ?? "").trim() } }
            : { password },
        );
        if (error) setMessage("Couldn’t save this change. Try signing in again.");
        else {
          change("options");
          setMessage(action === "profile" ? "Name saved." : "Password updated.");
        }
      }
    } catch {
      setMessage(offline);
    } finally {
      setBusy(false);
    }
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void authenticate(mode, new FormData(e.currentTarget));
  }
  async function transfer(action: Action) {
    if (!user || !sync || busy) return;
    if (
      action === "save" &&
      !confirm(
        "Sync progress, favorites, custom packs and settings with " +
          user.email +
          "? " +
          (sync.copy ? "This replaces the cloud copy. " : "") +
          "Future changes sync automatically.",
      )
    )
      return;
    if (
      action === "load" &&
      !confirm(
        "Replace this device’s progress and settings with the cloud copy and enable automatic sync? Export a JSON backup first if you need both.",
      )
    )
      return;
    if (
      action === "remove" &&
      !confirm("Delete the cloud copy and stop syncing? Local progress will stay here.")
    )
      return;
    setMessage("");
    await (await import("@/lib/progress-sync")).run(action, user.id);
  }
  const name =
    typeof user?.user_metadata.full_name === "string" ? user.user_metadata.full_name : "";
  const editing = user
    ? mode === "profile" || mode === "password"
    : ["login", "signup", "recover"].includes(mode);
  const locked = busy || sync?.busy;
  return (
    <section className="account" aria-labelledby="account-title">
      <div className={onEnter ? "sr-only" : "flex items-center gap-2 mb-2"}>
        <UserRound size={19} aria-hidden="true" className="text-primary" />
        <h2 id="account-title" style={{ marginBottom: 0 }}>
          {user ? "Profile" : onEnter ? "Sign in" : "Account"}
        </h2>
      </div>
      {!configured ? (
        <p>Account access is unavailable. Guest counting still works.</p>
      ) : editing ? (
        <form key={mode} onSubmit={submit} className="grid gap-3 animate-fade-slide-up">
          {mode === "profile" ? (
            <label>
              Display name
              <input required name="name" maxLength={64} autoComplete="name" defaultValue={name} />
            </label>
          ) : (
            <>
              {!user && (
                <label>
                  Email
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
              )}
              {mode !== "recover" && (
                <label>
                  Password
                  <input
                    required
                    type="password"
                    name="password"
                    minLength={mode === "login" ? 1 : 8}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    placeholder={mode === "login" ? "Password" : "At least 8 characters"}
                  />
                </label>
              )}
            </>
          )}
          <button type="submit" className="primary-account" disabled={busy}>
            {titles[mode]}
          </button>
          <div className="flex gap-2 flex-wrap">
            {mode === "login" && (
              <>
                <button type="button" onClick={() => change("signup")}>
                  Create account
                </button>
                <button type="button" onClick={() => change("recover")}>
                  Forgot password?
                </button>
              </>
            )}
            <button type="button" onClick={() => change("options")}>
              Back
            </button>
          </div>
        </form>
      ) : user ? (
        <div className="grid gap-3 animate-fade-slide-up">
          <div className="break-words">
            <strong>{name}</strong>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => change("profile")}>Edit name</button>
            <button onClick={() => change("password")}>Change password</button>
            <button disabled={locked} onClick={() => authenticate("logout")}>
              Sign out
            </button>
          </div>
          <p className="text-sm text-muted-foreground">
            Signing out keeps this device’s local progress.
          </p>
          <div className="flex items-center gap-2 border-t pt-4">
            <Cloud size={18} />
            Cloud sync
          </div>
          <p className="text-sm" role="status">
            {sync ? messages[sync.status] : "Checking progress…"}
          </p>
          {sync?.copy && (
            <p className="text-xs text-muted-foreground">
              Last saved · {new Date(sync.copy.updated_at).toLocaleString()}
            </p>
          )}
          <div className="flex gap-2 flex-wrap">
            {(!sync?.enabled || sync.status === "conflict") && sync?.copy !== undefined && (
              <>
                <button
                  className="primary-account"
                  disabled={locked}
                  onClick={() => transfer("save")}
                >
                  {sync.copy ? "Use this device" : "Start syncing"}
                </button>
                {sync.copy && (
                  <button disabled={locked} onClick={() => transfer("load")}>
                    Use cloud copy
                  </button>
                )}
              </>
            )}
            <button disabled={locked} onClick={() => transfer("refresh")}>
              {sync?.enabled ? "Sync now" : "Refresh"}
            </button>
            {sync?.enabled && (
              <button disabled={locked} onClick={() => transfer("pause")}>
                Stop syncing
              </button>
            )}
            {sync?.copy && (
              <button disabled={locked} onClick={() => transfer("remove")}>
                Delete cloud copy
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-2">
          {!onEnter && (
            <p className="text-sm text-muted-foreground mb-1">
              Sign in to sync across devices, or keep counting locally.
            </p>
          )}
          <button
            className="primary-account"
            disabled={busy}
            onClick={() => authenticate("google")}
          >
            Continue with Google
          </button>
          <button disabled={busy} onClick={() => change("login")}>
            <Mail size={17} />
            Continue with email
          </button>
          {onEnter ? (
            <button type="button" className="guest-entry" onClick={onEnter} disabled={busy}>
              Continue as guest
            </button>
          ) : (
            <Link to="/" className="text-sm text-center py-3 text-muted-foreground">
              Continue as guest
            </Link>
          )}
        </div>
      )}
      <p className="text-xs flex gap-5 justify-center mt-3 underline">
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Service</Link>
      </p>
      <p role="status" className="text-sm mt-2 empty:hidden">
        {busy ? "Connecting…" : message}
      </p>
    </section>
  );
}
