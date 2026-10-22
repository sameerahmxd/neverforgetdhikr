import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, Sparkles, Library } from "lucide-react";
import { SideDrawer } from "@/components/SideDrawer";
import { DhikrCounter } from "@/components/DhikrCounter";
import { updateStreak, useDhikrStore, vibrate, type AppState } from "@/lib/dhikr-store";
import { chooseNextDhikr, resolveActivePack } from "@/lib/active-pack";

export const Route = createFileRoute("/")({
  component: DhikrPage,
  head: () => ({
    meta: [
      { property: "og:title", content: "Dhikr — Peaceful Remembrance of Allah" },
      { property: "og:description", content: "A minimal, distraction-free dhikr counter to support your daily remembrance of Allah. Installable as a PWA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { title: "Dhikr — Peaceful Remembrance of Allah" },
      {
        name: "description",
        content:
          "A minimal, distraction-free dhikr counter to support your daily remembrance of Allah. Installable as a PWA.",
      },
    ],
  }),
});

/**
 * The dhikr the counter is actually showing. The stored session id can still be unset
 * (a fresh install falls back to the pack's first entry), so rotation must be steered by
 * what is on screen rather than by the id alone.
 */
function onScreenId(s: AppState): string | undefined {
  const active = resolveActivePack(s).dhikrs;
  if (active.length === 0) return undefined;
  const found = s.currentDhikrId ? active.find((d) => d.id === s.currentDhikrId) : undefined;
  return (found ?? active[s.currentIndex % active.length] ?? active[0])?.id;
}

function DhikrPage() {
  const { state, setState } = useDhikrStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [skipDirection, setSkipDirection] = useState<"left" | "right" | null>(null);

  const pack = resolveActivePack(state);
  const dhikrs = pack.dhikrs;
  const safeIndex = dhikrs.length > 0 ? state.currentIndex % dhikrs.length : 0;
  const current = dhikrs.find((d) => d.id === state.currentDhikrId) ?? dhikrs[safeIndex];
  const goldMode = state.settings.dhulHijjahMode;

  // Swipe handling
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0 && touchStartX.current < 40) {
        setDrawerOpen(true);
      } else if (dx < 0 && drawerOpen) {
        setDrawerOpen(false);
      } else if (!drawerOpen && dhikrs.length > 1) {
        setSkipDirection(dx < 0 ? "left" : "right");
        vibrate(10);
        setState((s) => {
          if (s.settings.rotationMode !== "focused") {
            const next = chooseNextDhikr({ ...s, currentDhikrId: onScreenId(s) });
            if (!next) return s;
            return {
              ...s,
              currentDhikrId: next.dhikr.id,
              currentIndex: dhikrs.findIndex((d) => d.id === next.dhikr.id),
              currentCount: 0,
              rotationHistory: next.history,
            };
          }
          const len = dhikrs.length;
          const nextIndex =
            dx < 0
              ? (s.currentIndex + 1) % len
              : (s.currentIndex - 1 + len) % len;
          return { ...s, currentIndex: nextIndex, currentDhikrId: dhikrs[nextIndex]?.id, currentCount: 0 };
        });
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handleTap = () => {
    // A tap that finishes the current dhikr advances the session — animate it as a forward skip.
    const activeNow = resolveActivePack(state).dhikrs;
    const idxNow = activeNow.findIndex((d) => d.id === state.currentDhikrId);
    const curNow = activeNow[idxNow >= 0 ? idxNow : state.currentIndex % activeNow.length];
    if (curNow && state.currentCount + 1 >= curNow.target) setSkipDirection("left");

    setState((s) => {
      const active = resolveActivePack(s).dhikrs;
      if (active.length === 0) return s;
      const byId = s.currentDhikrId ? active.findIndex((d) => d.id === s.currentDhikrId) : -1;
      const idx = byId >= 0 ? byId : s.currentIndex % active.length;
      const cur = active[idx];
      const newCount = s.currentCount + 1;
      // Milestone vibration
      if (newCount === 33 || newCount === 66) vibrate([30, 40, 60]);
      if (newCount === 99) vibrate([40, 50, 80, 50, 80]);
      const todayCounts = {
        ...s.todayCounts,
        [cur.id]: (s.todayCounts[cur.id] ?? 0) + 1,
      };
      const recent = [cur.id, ...(s.recentDhikrIds ?? []).filter((id) => id !== cur.id)].slice(0, 8);
      let next = { ...s, currentCount: newCount, todayCounts, recentDhikrIds: recent };
      next = updateStreak(next);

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
    });
  };

  // The slide class is applied once per transition, then cleared.
  useEffect(() => {
    if (!skipDirection) return;
    const t = setTimeout(() => setSkipDirection(null), 400);
    return () => clearTimeout(t);
  }, [skipDirection]);

  // Ensure the active session always points to a valid dhikr when pack/settings change.
  useEffect(() => {
    setState((s) => {
      const active = resolveActivePack(s).dhikrs;
      if (active.length === 0) return s;
      if (s.currentDhikrId && active.some((d) => d.id === s.currentDhikrId)) return s;
      const selected = s.settings.rotationMode !== "focused" ? chooseNextDhikr(s) : null;
      const preferred = s.settings.startupDhikrId
        ? active.find((d) => d.id === s.settings.startupDhikrId)
        : undefined;
      const first = preferred ?? selected?.dhikr ?? active[0];
      return {
        ...s,
        currentIndex: active.findIndex((d) => d.id === first.id),
        currentDhikrId: first.id,
        currentCount: 0,
        rotationHistory: selected?.history ?? s.rotationHistory,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pack.id, state.settings.rotationMode, state.settings.enabledCategories.join("|"), state.settings.dhulHijjahMode, state.settings.favoritesOnly, state.settings.favoriteDhikrIds.join("|")]);

  if (!current) {
    return (
      <main className="flex h-dvh flex-col items-center justify-center px-6 text-center">
        <p className="text-muted-foreground mb-4">This pack is empty.</p>
        <Link
          to="/library"
          className="rounded-full bg-primary text-primary-foreground px-5 py-2 text-sm"
        >
          Browse library
        </Link>
      </main>
    );
  }

  return (
    <main
      className="relative flex h-dvh flex-col overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 pt-4 pb-2">
        <button
          onClick={() => setDrawerOpen(true)}
          className="p-3 -m-1 rounded-full hover:bg-accent/50 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5 text-muted-foreground" />
        </button>

        <Link
          to="/library"
          className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-muted-foreground/80 hover:text-foreground transition-colors px-3 py-1.5 rounded-full"
        >
          {goldMode ? (
            <span className="flex items-center gap-1.5 text-gold animate-shimmer-gold">
              <Sparkles className="h-3.5 w-3.5" />
              Dhul Hijjah
            </span>
          ) : (
            <>
              <span className="truncate max-w-[180px]">{pack.name}</span>
              <Library className="h-3 w-3 opacity-60" />
            </>
          )}
        </Link>

        <div className="w-11" />
      </header>

      <DhikrCounter
        dhikr={current}
        count={state.currentCount}
        goldMode={goldMode}
        skipDirection={skipDirection}
        onTap={handleTap}
        totalDhikrs={dhikrs.length}
        onReset={() => setState((s) => ({ ...s, currentCount: 0 }))}
      />

      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        streak={state.streak}
        todayCount={Object.values(state.todayCounts).reduce((s, c) => s + c, 0)}
        dailyGoal={state.settings.dailyGoal ?? 100}
      />
    </main>
  );
}
