import { useEffect, useState, useCallback } from "react";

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

const STORAGE_KEY = "dhikr-app-state-v3";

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
    startupDhikrId: undefined,
    dhulHijjahMode: false,
    targetOverrides: {},
    dailyGoal: 100,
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
  const day = new Date(date);
  day.setHours(12, 0, 0, 0);
  day.setDate(day.getDate() + offset);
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

function loadState(): AppState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ??
      localStorage.getItem("dhikr-app-state-v2") ??
      localStorage.getItem("dhikr-app-state-v1");
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const settings: SessionSettings = { ...defaultSettings(), ...(parsed.settings ?? {}) };
    if (!Array.isArray(settings.enabledCategories) || settings.enabledCategories.length === 0) {
      settings.enabledCategories = DEFAULT_ENABLED_CATEGORIES;
    }
    if (!Array.isArray(settings.categoryOrder) || settings.categoryOrder.length === 0) {
      settings.categoryOrder = DEFAULT_ENABLED_CATEGORIES;
    }
    if (!Array.isArray(settings.favoriteDhikrIds)) settings.favoriteDhikrIds = [];
    if (typeof settings.favoritesOnly !== "boolean") settings.favoritesOnly = false;
    const merged: AppState = {
      ...defaultState(),
      ...parsed,
      settings,
      rotationHistory: {
        dhikrIds: parsed.rotationHistory?.dhikrIds ?? [],
        categoryIds: parsed.rotationHistory?.categoryIds ?? [],
      },
      history: parsed.history ?? {},
      recentDhikrIds: parsed.recentDhikrIds ?? [],
    };
    return rollDay(merged);
  } catch {
    return defaultState();
  }
}

function saveState(state: AppState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore quota errors */
  }
}

export function useDhikrStore() {
  // Hydrate the server snapshot before reading or writing device-local sessions.
  const [state, setState] = useState<AppState>(defaultState);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setState(loadState());
    setReady(true);
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const now = new Date();
      setState((s) => rollDay(s, now));
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      timer = window.setTimeout(refresh, Math.min(midnight.getTime() - now.getTime(), 60000));
    }
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  useEffect(() => {
    if (ready) saveState(state);
  }, [state, ready]);

  const update = useCallback((updater: (s: AppState) => AppState) => {
    const now = new Date();
    setState((s) => updater(rollDay(s, now)));
  }, []);

  return { state, ready, setState: update };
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

export function vibrate(pattern: number | number[] = 12) {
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
