import {
  BALANCED_LIBRARY_PACK_ID,
  CATEGORY_DEFINITIONS,
  createBalancedPack,
  getPackById,
  type DhikrPack,
} from "./dhikr-library";
import type { AppState, Dhikr, RotationHistory } from "./dhikr-store";

export const MY_DHIKRS_PACK_ID = "my-dhikrs";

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
    return createBalancedPack(state.settings.enabledCategories);
  }
  const lib = getPackById(id);
  if (lib) return lib;
  return createBalancedPack(state.settings.enabledCategories);
}

export function packDhikrs(state: AppState): Dhikr[] {
  return resolveActivePack(state).dhikrs;
}

function weightedPick<T>(items: T[], weight: (item: T) => number): T {
  const total = items.reduce((sum, item) => sum + Math.max(0.1, weight(item)), 0);
  let roll = Math.random() * total;
  for (const item of items) {
    roll -= Math.max(0.1, weight(item));
    if (roll <= 0) return item;
  }
  return items[items.length - 1];
}

export function chooseNextDhikr(state: AppState): { dhikr: Dhikr; history: RotationHistory } | null {
  const pack = resolveActivePack(state);
  const dhikrs = pack.dhikrs.filter((item) => Boolean(item.arabic && item.transliteration));
  if (dhikrs.length === 0) return null;

  const recentDhikrIds = state.rotationHistory.dhikrIds.slice(-6);
  const recentCategoryIds = state.rotationHistory.categoryIds.slice(-4);
  const balanced = pack.id === BALANCED_LIBRARY_PACK_ID;

  let pool = dhikrs.filter((item) => !recentDhikrIds.slice(-3).includes(item.id));
  if (pool.length === 0) pool = dhikrs;

  if (balanced && pool.some((item) => !recentCategoryIds.slice(-2).includes(item.category ?? ""))) {
    pool = pool.filter((item) => !recentCategoryIds.slice(-2).includes(item.category ?? ""));
  }

  const coreCategories = ["tasbeeh", "istighfar", "salawat"];
  const overdueCore = coreCategories.find((category) => !recentCategoryIds.includes(category));
  if (balanced && overdueCore && pool.some((item) => item.category === overdueCore)) {
    pool = pool.filter((item) => item.category === overdueCore);
  }

  const chosen = weightedPick(pool, (item) => {
    const category = item.category ?? "custom";
    let score = 1;
    if (state.settings.favoriteCategories.includes(category)) score += 1.2;
    if (coreCategories.includes(category)) score += 0.8;
    if (recentCategoryIds.at(-1) === category) score -= 0.7;
    if (recentDhikrIds.includes(item.id)) score -= 0.6;
    return score;
  });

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
