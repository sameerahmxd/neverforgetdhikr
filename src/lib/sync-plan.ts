export interface Checkpoint {
  owner: string;
  revision: string;
  digest: string;
}

// Compare both replicas with the last common version. Never guess which
// device wins when both have been used independently.
export function syncPlan(
  owner: string,
  base: Checkpoint | null,
  local: string,
  remote: string | null,
) {
  if (!base || base.owner !== owner) return "off";
  if (!remote) return "removed";
  if (base.revision !== remote) return base.digest === local ? "download" : "conflict";
  return base.digest === local ? "current" : "upload";
}

// An interrupted upload may already be committed. Identical snapshots
// can safely adopt that revision without uploading or replacing progress.
export function reconcileConflict(local: string, remote: string) {
  return local === remote ? "current" : "conflict";
}
