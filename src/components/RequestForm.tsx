import { useState } from "react";
import { configured } from "@/lib/cloud-config";
import { Link } from "@tanstack/react-router";

export function RequestForm({
  entry = "support",
  citation = "",
}: {
  entry?: string;
  citation?: string;
}) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  if (done)
    return <p role="status">Received privately for review. Nothing is published automatically.</p>;
  return (
    <form
      className="request grid gap-4 text-sm"
      onSubmit={async (event) => {
        event.preventDefault();
        if (busy) return;
        const form = new FormData(event.currentTarget);
        setBusy(true);
        try {
          if (!configured) throw Error();
          const { client } = await import("@/lib/cloud");
          if (!(await client.auth.getSession()).data.session) {
            setStatus("Sign in with a confirmed account first.");
            return;
          }
          const { error } = await client.rpc("submit_dhikr_request", {
            entry,
            citation,
            ...Object.fromEntries(form),
          });
          if (error) {
            setStatus(
              error.message.startsWith("Please wait")
                ? "Please wait. Limit of one request per minute and five per day."
                : "Could not send. Check your confirmed account and form details.",
            );
            return;
          }
          setDone(true);
        } catch {
          setStatus("Could not connect. Check your connection and try again.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <p>
        Requires a confirmed account.{" "}
        <Link className="underline" to="/settings">
          Sign in through Settings
        </Link>
        . Only include information needed for review.
      </p>
      {entry !== "support" && (
        <small>
          {entry} · {citation}
        </small>
      )}
      <label>
        Request type
        <select name="kind">
          {(entry === "support"
            ? ["Support", "Privacy"]
            : ["Arabic", "Transliteration", "Translation", "Source", "Count or occasion", "Other"]
          ).map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        {entry === "support" ? "Message" : "Suggested correction"}
        <textarea name="suggestion" required minLength={8} maxLength={3000} />
      </label>
      <label>
        Supporting source URL (optional)
        <input
          name="evidence"
          type="url"
          pattern="https://.+"
          placeholder="https://"
          maxLength={800}
        />
      </label>
      <label>
        Contact email (optional, for replies)
        <input name="email" type="email" maxLength={254} />
      </label>
      <button className="start-reading" disabled={busy}>
        Send privately
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
