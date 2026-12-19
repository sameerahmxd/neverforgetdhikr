import { device, type Pulse } from "./device.ts";
import { resolveActivePack, chooseNextDhikr } from "./active-pack.ts";
import { useSyncExternalStore } from "react";
import { readSession, saveSession, STORAGE_KEY } from "./persistence.ts";

export interface Dhikr {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  target: number;
  /** Primary library category. Custom adhkar may omit it. */
  category?: string;
}

export interface CustomPack {
  id: string;
  name: string;
  description?: string;
  dhikrs: Dhikr[];
}

export type RotationMode = "balanced" | "random" | "focused";

export interface SessionSettings {
  rotationMode: RotationMode;
  enabledCategories: string[];
  favoriteCategories: string[];
  /** Per-dhikr favorites (by dhikr id) used for stars and favorites-only mode. */
  favoriteDhikrIds: string[];
  /** When true, only favorited dhikrs appear in balanced/random rotation. */
  favoritesOnly: boolean;
  /** User-controlled order of categories (ids). Extras append at the end. */
  categoryOrder: string[];
  startupCategory: string;
  /** Optional preferred starting dhikr id (used on first session each day). */
  startupDhikrId?: string;
  dhulHijjahMode: boolean;
  targetOverrides: Record<string, number>;
  dailyGoal: number;
  sound: boolean;
  vibration: boolean;
  duaBookmarks?: string[];
  ambient?: boolean;
  theme?: "pearl" | "charcoal" | "emerald" | "black" | "ivory";
}

export interface RotationHistory {
  dhikrIds: string[];
  categoryIds: string[];
}

export interface AppState {
  /** Editable list backing the "my dhikr" custom pack (legacy field, kept for Settings). */
  dhikrs: Dhikr[];
  /** ID of the currently active pack — library pack id, "custom:<id>", or "my-dhikrs". */
  activePackId: string;
  /** ID of the dhikr currently displayed by the dynamic rotation engine. */
  currentDhikrId?: string;
  currentIndex: number;
  currentCount: number;
  todayKey: string;
  todayCounts: Record<string, number>;
  streak: number;
  lastActiveDate: string | null;
  customPacks: CustomPack[];
  settings: SessionSettings;
  rotationHistory: RotationHistory;
  history: Record<string, Record<string, number>>;
  recentDhikrIds: string[];
}

export const BALANCED_PACK_ID = "balanced-mixed";

const DEFAULT_ENABLED_CATEGORIES = [
  "tasbeeh",
  "istighfar",
  "salawat",
  "morning",
  "evening",
  "sleep",
  "after-salah",
  "tawbah",
  "stress-relief",
  "study-focus",
  "gratitude",
  "tawakkul",
];

function defaultSettings(): SessionSettings {
  return {
    rotationMode: "balanced",
    enabledCategories: DEFAULT_ENABLED_CATEGORIES,
    favoriteCategories: ["tasbeeh", "istighfar", "salawat"],
    favoriteDhikrIds: [],
    favoritesOnly: false,
    categoryOrder: DEFAULT_ENABLED_CATEGORIES,
    startupCategory: "balanced",
    dhulHijjahMode: false,
    targetOverrides: {},
    dailyGoal: 100,
    sound: true,
    vibration: true,
  };
}

export const DEFAULT_DHIKRS: Dhikr[] = [
  {
    id: "subhanallah",
    arabic: "سُبْحَانَ ٱللَّٰهِ",
    transliteration: "SubhanAllah",
    meaning: "Glory be to Allah",
    target: 33,
  },
  {
    id: "alhamdulillah",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    target: 33,
  },
  {
    id: "allahuakbar",
    arabic: "ٱللَّٰهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    target: 34,
  },
  {
    id: "astaghfirullah",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ",
    transliteration: "Astaghfirullah",
    meaning: "I seek forgiveness from Allah",
    target: 33,
  },
  {
    id: "lailahaillallah",
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ",
    transliteration: "La ilaha illallah",
    meaning: "There is no god but Allah",
    target: 33,
  },
];

export const DHUL_HIJJAH_DHIKRS: Dhikr[] = [
  {
    id: "allahuakbar",
    arabic: "ٱللَّٰهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    target: 33,
  },
  {
    id: "lailahaillallah",
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ",
    transliteration: "La ilaha illallah",
    meaning: "There is no god but Allah",
    target: 33,
  },
  {
    id: "alhamdulillah",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    target: 33,
  },
];

export function dayKey(date = new Date(), offset = 0) {
  const day = offset ? new Date(date) : date;
  if (offset) {
    day.setHours(12, 0, 0, 0);
    day.setDate(day.getDate() + offset);
  }
  return [
    day.getFullYear(),
    String(day.getMonth() + 1).padStart(2, "0"),
    String(day.getDate()).padStart(2, "0"),
  ].join("-");
}

// A time zone change can revisit a day. Move its counts back out of the archive
// so lifetime totals include each count exactly once.
export function rollDay(state: AppState, now = new Date()): AppState {
  const today = dayKey(now);
  if (state.todayKey === today) return state;
  const history = { ...state.history };
  if (Object.keys(state.todayCounts).length) history[state.todayKey] = state.todayCounts;
  const todayCounts = history[today] ?? {};
  delete history[today];
  const active = Object.values(todayCounts).some((n) => n > 0);
  const yesterday = dayKey(now, -1);
  let streak = state.lastActiveDate === yesterday ? state.streak : 0;
  if (active || history[yesterday]) {
    let days = 0;
    while (Object.values(history[dayKey(now, -1 - days)] ?? {}).some((n) => n > 0)) days++;
    streak = Math.max(days, streak) + (active ? 1 : 0);
  }
  return {
    ...state,
    history,
    todayKey: today,
    todayCounts,
    currentCount: 0,
    streak,
    lastActiveDate: active ? today : streak ? yesterday : state.lastActiveDate,
  };
}

export function updateStreak(state: AppState, now = new Date()): AppState {
  const current = rollDay(state, now);
  if (current.lastActiveDate === current.todayKey) return current;
  const streak = current.lastActiveDate === dayKey(now, -1) ? current.streak + 1 : 1;
  return { ...current, lastActiveDate: current.todayKey, streak };
}

export function defaultState(now = new Date()): AppState {
  return {
    dhikrs: DEFAULT_DHIKRS,
    activePackId: BALANCED_PACK_ID,
    currentIndex: 0,
    currentCount: 0,
    todayKey: dayKey(now),
    todayCounts: {},
    streak: 0,
    lastActiveDate: null,
    customPacks: [],
    settings: defaultSettings(),
    rotationHistory: { dhikrIds: [], categoryIds: [] },
    history: {},
    recentDhikrIds: [],
  };
}

// One client snapshot across route changes, even when device storage is unavailable.
const initial = { state: defaultState(), ready: false, notice: "" };
let snapshot = initial;
let persisted: string | null = null;
let dirty = false;
// Keep the primary synchronous. Refresh the fallback periodically instead of
// copying the entire archive twice for every tap.
let nextCheckpoint = 0;
let damaged = false;
let blocked = false;
const listeners = new Set<() => void>();
const unsaved = "Changes are in memory only. Export a backup in Settings before leaving.";
function publish(state: AppState, notice = "") {
  snapshot = { state, ready: true, notice };
  listeners.forEach((fn) => fn());
}
function hydrate() {
  try {
    const loaded = readSession(window.localStorage, defaultState());
    persisted = loaded.primary;
    blocked = false;
    damaged = loaded.damaged;
    nextCheckpoint = 0;
    const state = rollDay(loaded.state);
    publish(
      state,
      loaded.damaged || loaded.recovered
        ? "Recovered an earlier saved session. Check your progress in Settings."
        : "",
    );
    if (state !== loaded.state || !persisted || loaded.damaged) write(state);
  } catch {
    blocked = true;
    publish(snapshot.state, unsaved);
  }
}

function write(state: AppState, restoring = false) {
  try {
    if (blocked && !restoring) throw Error();
    const previous = persisted;
    persisted = saveSession(
      localStorage,
      state,
      restoring ? localStorage.getItem(STORAGE_KEY) : persisted,
      Date.now() >= nextCheckpoint || restoring,
      damaged || blocked,
    );
    if (previous && (Date.now() >= nextCheckpoint || restoring))
      nextCheckpoint = Date.now() + 30000;
    damaged = false;
    dirty = false;
    blocked = false;
    return true;
  } catch {
    if (!restoring) {
      dirty = true;
      publish(state, unsaved);
    }
    return false;
  }
}
function update(updater: (s: AppState) => AppState) {
  if (!snapshot.ready) hydrate();
  const before = snapshot.state;
  const state = updater(rollDay(before));
  if (state !== before) {
    if (before.todayKey !== state.todayKey) nextCheckpoint = 0;
    if (write(state)) publish(state);
  }
  return state;
}

export function restoreSession(input: AppState, expected?: AppState) {
  // Cloud reads may finish after a tap, a settings edit or a write in another tab.
  if (expected && (snapshot.state !== expected || localStorage.getItem(STORAGE_KEY) !== persisted))
    return false;
  const state = rollDay(input);
  if (!write(state, true)) return false;
  publish(state);
  return true;
}

export function getProgress() {
  return snapshot.ready && !dirty && !blocked && !snapshot.notice ? snapshot.state : null;
}
export function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!snapshot.ready) hydrate();
  if (listeners.size === 1) watch();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) stop();
  };
}
let stop = () => {};
function watch() {
  let timer: number;
  function refresh() {
    window.clearTimeout(timer);
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    if (dirty && !blocked && write(snapshot.state)) publish(snapshot.state);
    update((s) => s);
    if (!document.hidden) timer = window.setTimeout(refresh, midnight.getTime() - now.getTime());
  }
  function sync(event: StorageEvent) {
    if (event.key === STORAGE_KEY && !dirty && event.newValue !== persisted) hydrate();
  }
  refresh();
  window.addEventListener("storage", sync);
  window.addEventListener("focus", refresh);
  document.addEventListener("visibilitychange", refresh);
  stop = () => {
    window.clearTimeout(timer);
    window.removeEventListener("storage", sync);
    window.removeEventListener("focus", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

// Stable settings objects avoid repainting the shell on every count.
export function useDeviceSettings() {
  return useSyncExternalStore(
    subscribe,
    () => snapshot.state.settings,
    () => initial.state.settings,
  );
}
export function useStorageNotice() {
  return useSyncExternalStore(
    subscribe,
    () => snapshot.notice,
    () => initial.notice,
  );
}

export function useDhikrStore() {
  const current = useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => initial,
  );
  return { ...current, setState: update };
}

export function isDhulHijjahFirst10(date = new Date()): boolean {
  try {
    const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "numeric",
    });
    const parts = fmt.formatToParts(date);
    const month = Number(parts.find((p) => p.type === "month")?.value);
    const day = Number(parts.find((p) => p.type === "day")?.value);
    return month === 12 && day >= 1 && day <= 10;
  } catch {
    return false;
  }
}

export function vibrate(pattern: number | number[] = 12, kind: Pulse = "tap") {
  if (!snapshot.state.settings.vibration) return;
  if (device) {
    void device.pulse({ kind }).catch(() => undefined);
    return;
  }
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      /* ignore */
    }
  }
}

/** Return the effective target for a dhikr in a pack, respecting user overrides. */
export function effectiveTarget(
  packId: string,
  dhikrId: string,
  defaultTarget: number,
  settings: SessionSettings,
): number {
  return settings.targetOverrides[`${packId}__${dhikrId}`] ?? defaultTarget;
}

export function computeTotalLifetime(state: AppState): number {
  const historyTotal = Object.values(state.history).reduce((sum, day) => {
    return sum + Object.values(day).reduce((s, c) => s + c, 0);
  }, 0);
  const todayTotal = Object.values(state.todayCounts).reduce((s, c) => s + c, 0);
  return historyTotal + todayTotal;
}

export interface CountChange {
  before: AppState;
  after: AppState;
}
export function recordCount(state: AppState, now = new Date()): CountChange {
  const before = rollDay(state, now);
  return { before, after: advance(before, now) };
}
// Identity guards against undoing across resets, day changes, restores or tab updates.
export function undoCount(current: AppState, change: CountChange) {
  return current === change.after ? change.before : current;
}
function advance(s: AppState, now: Date): AppState {
  const active = resolveActivePack(s).dhikrs;
  if (active.length === 0) return s;
  const byId = s.currentDhikrId ? active.findIndex((d) => d.id === s.currentDhikrId) : -1;
  const idx = byId >= 0 ? byId : s.currentIndex % active.length;
  const cur = active[idx];
  const newCount = s.currentCount + 1;
  const todayCounts = {
    ...s.todayCounts,
    [cur.id]: (s.todayCounts[cur.id] ?? 0) + 1,
  };
  const recent = [cur.id, ...(s.recentDhikrIds ?? []).filter((id) => id !== cur.id)].slice(0, 8);
  const next = {
    ...updateStreak(s, now),
    currentCount: newCount,
    todayCounts,
    recentDhikrIds: recent,
  };

  if (newCount >= cur.target) {
    if (s.settings.rotationMode !== "focused") {
      const selected = chooseNextDhikr({ ...next, currentDhikrId: cur.id });
      if (selected) {
        return {
          ...next,
          currentCount: 0,
          currentDhikrId: selected.dhikr.id,
          currentIndex: active.findIndex((d) => d.id === selected.dhikr.id),
          rotationHistory: selected.history,
        };
      }
    }
    const nextIndex = (idx + 1) % active.length;
    return {
      ...next,
      currentCount: 0,
      currentIndex: nextIndex,
      currentDhikrId: active[nextIndex]?.id,
    };
  }
  return next;
}
