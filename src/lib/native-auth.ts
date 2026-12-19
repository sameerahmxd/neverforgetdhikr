export const returnUri = "app.neverforgetdhikr.android://auth/callback";
export type Purpose = "login" | "delete" | "signup" | "recover";
export type Pending = { nonce: string; purpose: Purpose; expires: number; path: string };
export const pendingKey = "nfd-android-request";
export function beginRequest(purpose: Purpose) {
  const pending: Pending = {
    nonce: crypto.randomUUID(),
    purpose,
    expires: Date.now() + (purpose === "signup" || purpose === "recover" ? 3600000 : 600000),
    path: location.pathname === "/" ? "/" : "/settings",
  };
  localStorage.setItem(pendingKey, JSON.stringify(pending));
  return returnUri + "?request=" + pending.nonce;
}

// Only a matching, live request can consume this installation's PKCE verifier.
export function consumeReturn(
  url: string,
  storage: Pick<Storage, "getItem" | "removeItem">,
  now = Date.now(),
) {
  try {
    const pending: Pending | null = JSON.parse(storage.getItem(pendingKey) ?? "null");
    if (!pending || !Number.isFinite(pending.expires) || pending.expires <= now || !pending.nonce)
      return;
    if (url.length > 4096 || !url.startsWith(returnUri + "?")) return;
    const { searchParams: q, hash } = new URL(url);
    if (q.getAll("request").length !== 1 || q.get("request") !== pending.nonce) return;
    const codes = q.getAll("code");
    if (codes.length > 1 || (hash && !hash.startsWith("#error="))) return;
    const failed = q.has("error") || !!hash;
    if (!failed && !/^[A-Za-z0-9_-]{8,512}$/.test(codes[0] ?? "")) return;
    storage.removeItem(pendingKey);
    return {
      code: failed ? null : codes[0],
      purpose: pending.purpose,
      path: pending.path === "/" ? "/" : "/settings",
    };
  } catch {
    return;
  }
}
