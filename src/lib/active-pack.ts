import { LIBRARY_PACKS, getPackById, type DhikrPack } from "./dhikr-library";
import type { AppState, Dhikr } from "./dhikr-store";

export const MY_DHIKRS_PACK_ID = "my-dhikrs";

export function resolveActivePack(state: AppState, goldMode: boolean): DhikrPack {
  if (goldMode) {
    return getPackById("dhul-hijjah")!;
  }
  const id = state.activePackId;
  if (id === MY_DHIKRS_PACK_ID) {
    return {
      id: MY_DHIKRS_PACK_ID,
      name: "My Dhikrs",
      category: "Custom",
      description: "Your personal list",
      dhikrs: state.dhikrs,
    };
  }
  if (id.startsWith("custom:")) {
    const cid = id.slice("custom:".length);
    const found = state.customPacks.find((p) => p.id === cid);
    if (found)
      return {
        id: "custom:" + found.id,
        name: found.name,
        category: "Custom",
        description: found.description ?? "Custom pack",
        dhikrs: found.dhikrs,
      };
  }
  const lib = getPackById(id);
  if (lib) return lib;
  return LIBRARY_PACKS[0];
}

export function packDhikrs(state: AppState, goldMode: boolean): Dhikr[] {
  return resolveActivePack(state, goldMode).dhikrs;
}
