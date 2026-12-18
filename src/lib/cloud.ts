import { createClient } from "@supabase/supabase-js";
import { projectUrl, publishableKey, authKey } from "./cloud-config";
import { exportBackup, importBackup } from "./persistence";
import type { AppState } from "./dhikr-store";

export const client = createClient(projectUrl, publishableKey, {
  auth: { flowType: "pkce", storageKey: authKey, detectSessionInUrl: false },
});

export async function google() {
  const response = await fetch(projectUrl + "/auth/v1/settings", {
    headers: { apikey: publishableKey },
    cache: "no-store",
  });
  if (!response.ok) throw Error();
  if (!(await response.json()).external.google) return false;
  const { error } = await client.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: location.origin + "/settings" },
  });
  if (error) throw error;
  return true;
}

let callback: Promise<void> | undefined;
export function finishLogin(code: string) {
  // Strict mode and navigation can mount the settings panel twice.
  return (callback ??= client.auth.exchangeCodeForSession(code).then(({ error }) => {
    if (error) throw error;
  }));
}

export type Copy = { revision: string; updated_at: string };
const fields = "revision,updated_at";
export async function inspect(id: string): Promise<Copy | null> {
  const { data, error } = await client
    .from("dhikr_progress")
    .select(fields)
    .eq("user_id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function upload(id: string, state: AppState, previous: Copy | null): Promise<Copy> {
  const backup = JSON.parse(exportBackup(state));
  const table = client.from("dhikr_progress");
  // A stale save must never overwrite another device's newer revision.
  const write = previous
    ? table.update({ backup }).eq("user_id", id).eq("revision", previous.revision)
    : table.insert({ user_id: id, backup });
  const { data, error } = await write.select(fields).single();
  if (error) throw error;
  return data;
}

export async function download(id: string, copy: Copy) {
  const { data, error } = await client
    .from("dhikr_progress")
    .select("backup")
    .eq("user_id", id)
    .eq("revision", copy.revision)
    .single();
  if (error) throw error;
  return importBackup(JSON.stringify(data.backup));
}

export async function remove(id: string, copy: Copy) {
  const { error } = await client
    .from("dhikr_progress")
    .delete()
    .eq("user_id", id)
    .eq("revision", copy.revision)
    .select("revision")
    .single();
  if (error) throw error;
}
