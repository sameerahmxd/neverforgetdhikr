import { device } from "./device";
import { beginRequest, pendingKey, type Purpose } from "./native-auth";
import { createClient } from "@supabase/supabase-js";
import { projectUrl, publishableKey, authKey } from "./cloud-config";
import { exportBackup, importBackup } from "./persistence";
import type { AppState } from "./dhikr-store";

export const client = createClient(projectUrl, publishableKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    flowType: "pkce",
    storageKey: authKey,
    detectSessionInUrl: false,
  },
});

export function callbackUrl(purpose: Purpose) {
  return device ? beginRequest(purpose) : location.origin + "/auth/callback";
}
export async function google(verify = false) {
  try {
    if (!device) {
      const settings = await fetch(projectUrl + "/auth/v1/settings", {
        headers: { apikey: publishableKey },
        cache: "no-store",
      });
      if (!settings.ok || !(await settings.json()).external.google) return false;
    }
    const { data, error } = await client.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: callbackUrl(verify ? "delete" : "login"),
        skipBrowserRedirect: !!device,
        queryParams: verify ? { prompt: "select_account", max_age: "0" } : undefined,
      },
    });
    if (error) throw error;
    if (device) {
      const url = new URL(data.url);
      if (url.origin !== projectUrl || url.pathname !== "/auth/v1/authorize") throw Error();
      await device.browse({ url: data.url });
    }
    return true;
  } catch (error) {
    if (device) localStorage.removeItem(pendingKey);
    throw error;
  }
}

export async function finishLogin(code: string) {
  const { error } = await client.auth.exchangeCodeForSession(code);
  if (error) throw error;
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
