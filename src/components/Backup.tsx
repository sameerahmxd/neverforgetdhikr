import { device } from "@/lib/device";
import { useState } from "react";
import { useDhikrStore, restoreSession, vibrate } from "@/lib/dhikr-store";
import { exportBackup, importBackup } from "@/lib/persistence";

export function Backup() {
  const { state } = useDhikrStore();
  const [message, setMessage] = useState("");
  async function download(share = false) {
    try {
      const selected = document.documentElement.dataset.theme;
      const theme =
        state.settings.theme ??
        (selected === "black" ||
        selected === "emerald" ||
        selected === "charcoal" ||
        selected === "ivory"
          ? selected
          : "pearl");
      const json = exportBackup({ ...state, settings: { ...state.settings, theme } });
      if (new Blob([json]).size > 10 * 1024 * 1024) throw Error();
      if (device) {
        if (
          share &&
          !window.confirm(
            "Share your private progress, preferences and personal readings with another app?",
          )
        )
          return;
        const result = await device.backup({ json, share });
        if (result?.cancelled) {
          setMessage("Export cancelled.");
          return;
        }
        vibrate(15, "success");
        setMessage(share ? "Share sheet opened." : "Backup saved. Keep this file private.");
        return;
      }
      const blob = new Blob([json], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "dhikr-" + state.todayKey + ".json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      setMessage("Backup prepared. Keep this file private.");
    } catch {
      vibrate(18, "error");
      setMessage("Could not create a backup. Your data has not changed.");
    }
  }
  async function restore(file: File) {
    try {
      if (file.size > 10 * 1024 * 1024) throw Error();
      const saved = importBackup(await file.text());
      if (
        !window.confirm(
          "Replace this device’s progress, custom dhikrs and settings with the selected backup?",
        )
      )
        return;
      const ok = restoreSession(saved);
      vibrate(16, ok ? "success" : "error");
      setMessage(
        ok
          ? "Backup restored."
          : "Could not save. Check available space. Your current session is unchanged.",
      );
    } catch {
      vibrate(18, "error");
      setMessage("Invalid or unsupported backup. Choose a Dhikr JSON file up to 10 MB.");
    }
  }
  return (
    <section className="mb-6">
      <h2>Backup and restore</h2>
      <p className="text-sm text-muted-foreground">
        Save your progress, custom dhikrs and settings as a private JSON file.
      </p>
      <div className="flex gap-3 mt-3 flex-wrap">
        <button className="rounded-full px-4 border" onClick={() => void download()}>
          Export JSON
        </button>
        {device && (
          <button className="rounded-full px-4 border" onClick={() => void download(true)}>
            Share JSON
          </button>
        )}
        <label className="relative rounded-full px-4 border flex items-center cursor-pointer focus-within:ring-2 ring-primary min-h-11">
          Restore JSON
          <input
            className="sr-only"
            type="file"
            accept=".json,application/json"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void restore(file);
            }}
          />
        </label>
      </div>
      <p role="status" className="text-sm mt-2">
        {message}
      </p>
    </section>
  );
}
