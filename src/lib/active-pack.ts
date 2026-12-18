import {
  BALANCED_LIBRARY_PACK_ID,
  CATEGORY_DEFINITIONS,
  createBalancedPack,
  getPackById,
  type DhikrPack,
} from "./dhikr-library.ts";
import type { AppState, Dhikr, RotationHistory } from "./dhikr-store";

export const MY_DHIKRS_PACK_ID = "my-dhikrs";

// Category arrays are replaced on edits, so each selection only needs one library scan.
const balancedPacks = new WeakMap<string[], DhikrPack>();
function balancedPack(categories: string[]) {
  let pack = balancedPacks.get(categories);
  if (!pack) {
    pack = createBalancedPack(categories);
    balancedPacks.set(categories, pack);
  }
  return pack;
}

export function resolveActivePack(state: AppState): DhikrPack {
  if (state.settings.dhulHijjahMode) {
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
  if (id === BALANCED_LIBRARY_PACK_ID) {
    return balancedPack(state.settings.enabledCategories);
  }
  const lib = getPackById(id);
  if (lib) return lib;
  return balancedPack(state.settings.enabledCategories);
}

export function packDhikrs(state: AppState): Dhikr[] {
  return resolveActivePack(state).dhikrs;
}

function weightedPick<T>(items: T[], weight: (item: T) => number): T {
  const total = items.reduce((sum, item) => sum + Math.max(0.05, weight(item)), 0);
  let roll = Math.random() * total;
  for (const item of items) {
    roll -= Math.max(0.05, weight(item));
    if (roll <= 0) return item;
  }
  return items[items.length - 1];
}

/**
 * Pick the next dhikr from the active pack with strong anti-repetition and
 * fair category coverage. Supports balanced (weighted), random (uniform),
 * and focused (sequential — handled by caller) modes.
 */
export function chooseNextDhikr(
  state: AppState,
): { dhikr: Dhikr; history: RotationHistory } | null {
  const pack = resolveActivePack(state);
  let dhikrs = pack.dhikrs.filter((item) => Boolean(item.arabic && item.transliteration));

  // Apply favorites-only filter when meaningful.
  if (state.settings.favoritesOnly && state.settings.favoriteDhikrIds.length > 0) {
    const favs = new Set(state.settings.favoriteDhikrIds);
    const filtered = dhikrs.filter((d) => favs.has(d.id));
    if (filtered.length > 0) dhikrs = filtered;
  }
  if (dhikrs.length === 0) return null;
  if (dhikrs.length === 1) {
    const only = dhikrs[0];
    return {
      dhikr: only,
      history: {
        dhikrIds: [...state.rotationHistory.dhikrIds, only.id].slice(-12),
        categoryIds: [...state.rotationHistory.categoryIds, only.category ?? pack.id].slice(-12),
      },
    };
  }

  const recentDhikrIds = state.rotationHistory.dhikrIds.slice(-12);
  const recentCategoryIds = state.rotationHistory.categoryIds.slice(-6);
  const balanced =
    state.settings.rotationMode === "balanced" && pack.id === BALANCED_LIBRARY_PACK_ID;
  const random = state.settings.rotationMode === "random";

  // Hard avoidance window: avoid the last N distinct dhikrs whenever possible.
  const avoidWindow = Math.min(dhikrs.length - 1, 8);
  const avoid = new Set(recentDhikrIds.slice(-avoidWindow));
  // A skip must always land somewhere new, so the dhikr currently on screen is never a
  // candidate — even on a fresh profile where the history is still empty.
  const currentId = state.currentDhikrId;
  if (currentId) avoid.add(currentId);
  let pool = dhikrs.filter((item) => !avoid.has(item.id));
  if (pool.length === 0) {
    // Fall back: still avoid the immediate previous one and the one on screen.
    const last = recentDhikrIds.at(-1);
    pool = dhikrs.filter((item) => item.id !== last && item.id !== currentId);
    if (pool.length === 0) pool = dhikrs;
  }

  // For balanced rotation in the mixed pack, avoid back-to-back categories
  // and pull forward an overdue core category for fairness.
  if (balanced) {
    const lastCat = recentCategoryIds.at(-1);
    const noLastCat = pool.filter((item) => (item.category ?? "") !== lastCat);
    if (noLastCat.length > 0) pool = noLastCat;

    const coreCategories = ["tasbeeh", "istighfar", "salawat"];
    const overdueCore = coreCategories.find((category) => !recentCategoryIds.includes(category));
    if (overdueCore) {
      const corePool = pool.filter((item) => item.category === overdueCore);
      if (corePool.length > 0 && Math.random() < 0.55) pool = corePool;
    }
  }

  let chosen: Dhikr;
  if (random || !balanced) {
    // Uniform random (focused/random/single-category packs).
    chosen = pool[Math.floor(Math.random() * pool.length)];
  } else {
    const coreCategories = ["tasbeeh", "istighfar", "salawat"];
    chosen = weightedPick(pool, (item) => {
      const category = item.category ?? "custom";
      let score = 1;
      if (state.settings.favoriteCategories.includes(category)) score += 1.0;
      if (state.settings.favoriteDhikrIds.includes(item.id)) score += 0.6;
      if (coreCategories.includes(category)) score += 0.7;
      // Decay for anything seen recently.
      const idx = recentDhikrIds.lastIndexOf(item.id);
      if (idx >= 0) score -= 0.4 + (idx / recentDhikrIds.length) * 0.5;
      if (recentCategoryIds.at(-1) === category) score -= 0.6;
      return score;
    });
  }

  return {
    dhikr: chosen,
    history: {
      dhikrIds: [...recentDhikrIds, chosen.id].slice(-12),
      categoryIds: [...recentCategoryIds, chosen.category ?? pack.id].slice(-12),
    },
  };
}

export function startupPackId(startupCategory: string): string {
  if (startupCategory === "balanced") return BALANCED_LIBRARY_PACK_ID;
  return CATEGORY_DEFINITIONS.some((category) => category.id === startupCategory)
    ? startupCategory
    : BALANCED_LIBRARY_PACK_ID;
}
