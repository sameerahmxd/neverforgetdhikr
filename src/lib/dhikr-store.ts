import { useEffect, useState, useCallback } from "react";

export interface Dhikr {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  target: number;
}

export interface AppState {
  dhikrs: Dhikr[];
  currentIndex: number;
  currentCount: number;
  todayKey: string;
  todayCounts: Record<string, number>; // dhikrId -> count today
  streak: number;
  lastActiveDate: string | null;
}

const STORAGE_KEY = "dhikr-app-state-v1";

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

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadState(): AppState {
  if (typeof window === "undefined") {
    return {
      dhikrs: DEFAULT_DHIKRS,
      currentIndex: 0,
      currentCount: 0,
      todayKey: todayStr(),
      todayCounts: {},
      streak: 0,
      lastActiveDate: null,
    };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error("no state");
    const parsed = JSON.parse(raw) as AppState;
    // Reset today counts if new day
    const today = todayStr();
    if (parsed.todayKey !== today) {
      parsed.todayKey = today;
      parsed.todayCounts = {};
      parsed.currentCount = 0;
    }
    return parsed;
  } catch {
    return {
      dhikrs: DEFAULT_DHIKRS,
      currentIndex: 0,
      currentCount: 0,
      todayKey: todayStr(),
      todayCounts: {},
      streak: 0,
      lastActiveDate: null,
    };
  }
}

function saveState(state: AppState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useDhikrStore() {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const update = useCallback((updater: (s: AppState) => AppState) => {
    setState((s) => updater(s));
  }, []);

  return { state, setState: update };
}

/**
 * Approximate Islamic calendar Dhul Hijjah detection (first 10 days).
 * Uses Intl.DateTimeFormat with islamic-umalqura calendar.
 */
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

export function updateStreak(state: AppState): AppState {
  const today = todayStr();
  if (state.lastActiveDate === today) return state;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yStr = yesterday.toISOString().slice(0, 10);
  const newStreak = state.lastActiveDate === yStr ? state.streak + 1 : 1;
  return { ...state, lastActiveDate: today, streak: newStreak };
}
