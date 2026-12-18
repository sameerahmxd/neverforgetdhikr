import { useEffect, useState } from "react";
import { authKey, configured } from "@/lib/cloud-config";
import { Link } from "@tanstack/react-router";

const marker = authKey + "-deletion";
export function DeleteAccount() {
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [email, setEmail] = useState("");
  useEffect(() => {
    if (location.hash === "#deleted") {
      setStatus("Account deleted. Your local progress is still on this device.");
      return;
    }
    if (!configured) return;
    void import("@/lib/cloud")
      .then((c) => c.client.auth.getSession())
      .then(({ data }) => {
        const user = data.session?.user;
        if (!user) return;
        setEmail(user.email ?? "");
        const id = sessionStorage.getItem(marker);
        if (location.hash === "#confirm" && id === user.id) setReady(true);
        else if (id && id !== user.id)
          setStatus("Different account. Sign in to the original account before starting again.");
      })
      .catch(() => setStatus("Unable to check sign-in."));
  }, []);
  async function act(action: "password" | "google" | "delete", value = "") {
    if (busy) return;
    setBusy(true);
    setStatus("");
    try {
      const { client, callbackUrl } = await import("@/lib/cloud");
      const user = (await client.auth.getSession()).data.session?.user;
      if (!user?.email || user.email !== email) throw Error();
      if (action === "delete") {
        if (value !== "DELETE" || user.id !== sessionStorage.getItem(marker)) throw Error();
        const { error } = await client.rpc("delete_dhikr_account", { confirmation: value });
        if (error) throw error;
        sessionStorage.removeItem(marker);
        localStorage.removeItem(authKey + "-sync");
        localStorage.removeItem(authKey);
        localStorage.removeItem(authKey + "-recovery");
        history.replaceState(null, "", "/delete-account#deleted");
        location.reload();
        return;
      }
      const { error } = await client.rpc("delete_dhikr_account", { confirmation: "BEGIN" });
      if (error) throw error;
      sessionStorage.setItem(marker, user.id);
      if (action === "google") {
        sessionStorage.setItem(authKey + "-delete-return", String(Date.now() + 600000));
        const result = await client.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: callbackUrl,
            queryParams: { prompt: "select_account", max_age: "0" },
          },
        });
        if (result.error) throw result.error;
      } else {
        const result = await client.auth.signInWithPassword({ email: user.email, password: value });
        if (result.error || result.data.user?.id !== user.id) throw Error();
        setReady(true);
      }
    } catch {
      setReady(false);
      sessionStorage.removeItem(marker);
      sessionStorage.removeItem(authKey + "-delete-return");
      setStatus("Unable to complete this step. Check your connection and sign in again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="grid gap-4">
      <p>
        Deletion permanently removes your Supabase account, synced progress and private requests.
        Local progress, exports, other devices’ local copies and your Google account remain. Clear
        site data on each device separately if desired.
      </p>
      {email ? (
        <form
          key={String(ready)}
          className="request grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            void act(
              ready ? "delete" : "password",
              String(new FormData(e.currentTarget).get("value")),
            );
          }}
        >
          <p>{email}</p>
          {!ready && (
            <button
              type="button"
              className="start-reading"
              disabled={busy}
              onClick={() => act("google")}
            >
              Verify again with Google
            </button>
          )}
          <label>
            {ready
              ? "Type DELETE within ten minutes to confirm permanent deletion"
              : "Or enter your current password"}
            <input
              required
              type={ready ? "text" : "password"}
              autoComplete={ready ? "off" : "current-password"}
              name="value"
              pattern={ready ? "DELETE" : undefined}
            />
          </label>
          <button className="start-reading" disabled={busy}>
            {ready ? "Permanently delete my account" : "Verify password"}
          </button>
          <Link to="/settings" onClick={() => sessionStorage.removeItem(marker)}>
            Cancel
          </Link>
        </form>
      ) : (
        <Link to="/settings">Go to Settings to sign in</Link>
      )}
      <p role="status">{status}</p>
    </div>
  );
}
