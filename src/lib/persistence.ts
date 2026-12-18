import { z } from "zod";
import type { AppState } from "./dhikr-store";

export const STORAGE_KEY = "dhikr-app-state-v3";
export const DAMAGED_KEY = STORAGE_KEY + "-damaged";
export const RECOVERY_KEY = STORAGE_KEY + "-recovery";
const id = z
  .string()
  .min(1)
  .refine((key) => !Object.hasOwn(Object.prototype, key) && key !== "prototype");
const day = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const date = new Date(value + "T00:00:00Z");
    return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value);
  });
const natural = z.number().int().safe().nonnegative();
const positive = natural.positive();
const counts = z.record(id, natural);
const ids = z.array(id);
const dhikr = z
  .object({
    id,
    arabic: z.string(),
    transliteration: z.string(),
    meaning: z.string(),
    target: positive,
    category: id.optional(),
  })
  .strict();
const settings = z
  .object({
    rotationMode: z.enum(["focused", "random", "balanced"]),
    enabledCategories: ids,
    favoriteCategories: ids,
    favoriteDhikrIds: ids,
    favoritesOnly: z.boolean(),
    categoryOrder: ids,
    startupCategory: id,
    startupDhikrId: id.optional(),
    dhulHijjahMode: z.boolean(),
    targetOverrides: z.record(id, positive),
    dailyGoal: positive,
    sound: z.boolean(),
    vibration: z.boolean(),
    duaBookmarks: ids.optional(),
    ambient: z.boolean().optional(),
    theme: z.enum(["pearl", "charcoal", "emerald", "black", "ivory"]).optional(),
  })
  .strict();
const stateSchema = z
  .object({
    dhikrs: z.array(dhikr),
    activePackId: id,
    currentDhikrId: id.optional(),
    currentIndex: natural,
    currentCount: natural,
    todayKey: day,
    todayCounts: counts,
    streak: natural,
    lastActiveDate: day.nullable(),
    customPacks: z.array(
      z
        .object({
          id,
          name: z.string(),
          description: z.string().optional(),
          dhikrs: z.array(dhikr),
        })
        .strict(),
    ),
    settings,
    rotationHistory: z.object({ dhikrIds: ids, categoryIds: ids }).strict(),
    history: z.record(day, counts),
    recentDhikrIds: ids,
  })
  .strict()
  .refine((s) => !Object.hasOwn(s.history, s.todayKey), "Duplicate day");

function decode(raw: string): unknown {
  return JSON.parse(raw, (key, value) => {
    if (["__proto__", "prototype", "constructor"].includes(key)) throw Error("Invalid key");
    return value;
  });
}
const backup = z
  .object({ format: z.literal("dhikr"), version: z.literal(1), state: stateSchema })
  .strict();
export function exportBackup(state: AppState) {
  return JSON.stringify(backup.parse({ format: "dhikr", version: 1, state }));
}
export function importBackup(raw: string): AppState {
  return backup.parse(decode(raw)).state;
}

// Only device-local records can be partial. Imports must contain a complete versioned state.
function migrate(raw: string, defaults: AppState): AppState {
  const record = z
    .object({
      settings: settings
        .strip()
        .partial()
        .extend({
          enabledCategories: ids.optional().catch(undefined),
          categoryOrder: ids.optional().catch(undefined),
          favoriteDhikrIds: ids.optional().catch(undefined),
          favoritesOnly: z.boolean().optional().catch(undefined),
        })
        .optional(),
      rotationHistory: z
        .object({ dhikrIds: ids.optional(), categoryIds: ids.optional() })
        .optional(),
    })
    .passthrough()
    .parse(decode(raw));
  if (
    !["dhikrs", "todayCounts", "history", "currentCount", "settings", "customPacks"].some(
      (k) => k in record,
    )
  )
    throw Error("Unknown state");
  const prefs = { ...defaults.settings, ...record.settings };
  prefs.favoriteDhikrIds ??= [];
  prefs.favoritesOnly ??= false;
  if (!prefs.enabledCategories?.length)
    prefs.enabledCategories = defaults.settings.enabledCategories;
  if (!prefs.categoryOrder?.length) prefs.categoryOrder = defaults.settings.categoryOrder;
  return stateSchema.parse({
    ...defaults,
    ...record,
    settings: prefs,
    rotationHistory: { ...defaults.rotationHistory, ...record.rotationHistory },
  });
}

type Disk = Pick<Storage, "getItem" | "setItem">;
export function readSession(disk: Disk, defaults: AppState) {
  const primary = disk.getItem(STORAGE_KEY);
  let damaged = false;
  for (const key of [STORAGE_KEY, RECOVERY_KEY, "dhikr-app-state-v2", "dhikr-app-state-v1"]) {
    const raw = key === STORAGE_KEY ? primary : disk.getItem(key);
    if (raw === null) continue;
    try {
      const state = migrate(raw, defaults);
      return { state, primary, damaged, recovered: key === RECOVERY_KEY };
    } catch {
      damaged = true;
    }
  }
  if (damaged) throw Error("No valid saved session");
  return { state: defaults, primary, damaged: false, recovered: false };
}

// Compare with the last observed bytes before writing. Never overwrite a newer tab
// or the last usable recovery point with a corrupted primary.
export function saveSession(
  disk: Disk,
  state: AppState,
  expected: string | null,
  checkpoint: boolean,
  damaged = false,
) {
  const raw = JSON.stringify(state);
  if (disk.getItem(STORAGE_KEY) !== expected) throw Error("Newer session");
  if (raw === expected) return raw;
  if (damaged && expected !== null) disk.setItem(DAMAGED_KEY, expected);
  else if (checkpoint && expected) disk.setItem(RECOVERY_KEY, expected);
  disk.setItem(STORAGE_KEY, raw);
  return raw;
}
