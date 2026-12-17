import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, Maximize, Minimize, ChartNoAxesColumn, ChevronRight } from "lucide-react";
import { Rosette } from "@/components/Rosette";
import { SideDrawer } from "@/components/SideDrawer";
import { DhikrCounter } from "@/components/DhikrCounter";
import { updateStreak, useDhikrStore, vibrate, type AppState } from "@/lib/dhikr-store";
import { chooseNextDhikr, resolveActivePack } from "@/lib/active-pack";

export const Route = createFileRoute("/")({
  component: DhikrPage,
  head: () => ({
    meta: [
      { property: "og:title", content: "Dhikr — Peaceful Remembrance of Allah" },
      {
        property: "og:description",
        content:
          "A minimal, distraction-free dhikr counter to support your daily remembrance of Allah. Installable as a PWA.",
      },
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
  const { state, setState, ready } = useDhikrStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [skipDirection, setSkipDirection] = useState<"left" | "right" | null>(null);

  const pack = resolveActivePack(state);
  const dhikrs = pack.dhikrs;
  const safeIndex = dhikrs.length > 0 ? state.currentIndex % dhikrs.length : 0;
  const current = dhikrs.find((d) => d.id === state.currentDhikrId) ?? dhikrs[safeIndex];
  const goldMode = state.settings.dhulHijjahMode;

  const [focus, setFocus] = useState(false);
  const today = Object.values(state.todayCounts).reduce((sum, n) => sum + n, 0);
  const goal = state.settings.dailyGoal || 100;
  const gesture = useRef<{ x: number; y: number; time: number } | null>(null);
  const moved = useRef(false);
  const switchDhikr = (dx: number) => {
    if (dhikrs.length < 2) return;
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
      const idx = dhikrs.findIndex((d) => d.id === onScreenId(s));
      const nextIndex = dx < 0 ? (idx + 1) % len : (idx - 1 + len) % len;
      return {
        ...s,
        currentIndex: nextIndex,
        currentDhikrId: dhikrs[nextIndex]?.id,
        currentCount: 0,
      };
    });
  };

  function startSwipe(e: React.TouchEvent) {
    const { clientX: x, clientY: y } = e.touches[0];
    gesture.current = e.touches.length === 1 ? { x, y, time: e.timeStamp } : null;
    moved.current = e.touches.length !== 1;
  }
  function endSwipe(e: React.TouchEvent) {
    const start = gesture.current;
    gesture.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    moved.current = Math.hypot(dx, dy) > 10;
    const threshold = e.timeStamp - start.time < 250 ? 36 : 60;
    if (Math.abs(dx) < threshold || Math.abs(dx) < 1.6 * Math.abs(dy)) return;
    if (dx > 0 && start.x < 28 && !focus) setDrawerOpen(true);
    else switchDhikr(dx);
  }
  useEffect(() => {
    if (drawerOpen) return;
    function keys(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey || e.repeat) return;
      if (e.key === "Escape") setFocus(false);
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        switchDhikr(e.key === "ArrowLeft" ? 1 : -1);
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });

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
      const recent = [cur.id, ...(s.recentDhikrIds ?? []).filter((id) => id !== cur.id)].slice(
        0,
        8,
      );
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
    if (!ready) return;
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
  }, [
    ready,
    setState,
    pack.id,
    state.settings.rotationMode,
    state.settings.enabledCategories,
    state.settings.dhulHijjahMode,
    state.settings.favoritesOnly,
    state.settings.favoriteDhikrIds,
  ]);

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
    <>
      <main
        className="session"
        data-focus={focus}
        onTouchStart={startSwipe}
        onTouchEnd={endSwipe}
        onTouchCancel={() => {
          gesture.current = null;
          moved.current = true;
        }}
        onPointerDownCapture={() => {
          moved.current = false;
        }}
        onClickCapture={(e) => {
          if (moved.current && e.detail) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <header className="session-bar">
          {focus && <h1 className="sr-only">Dhikr focus mode</h1>}
          {!focus && (
            <>
              <button
                className="circle-action"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                aria-haspopup="dialog"
              >
                <Menu />
              </button>
              <h1 className="wordmark">
                <Rosette />
                Dhikr
              </h1>
            </>
          )}
          <button
            className="circle-action"
            onClick={() => setFocus(!focus)}
            aria-label={focus ? "Exit focus mode" : "Enter focus mode"}
            title={focus ? "Exit focus mode" : "Focus mode"}
          >
            {focus ? <Minimize /> : <Maximize />}
          </button>
        </header>
        <DhikrCounter
          packName={goldMode ? "Dhul Hijjah" : pack.name}
          focus={focus}
          onSwitch={switchDhikr}
          dhikr={current}
          count={state.currentCount}
          goldMode={goldMode}
          skipDirection={skipDirection}
          onTap={handleTap}
          totalDhikrs={dhikrs.length}
          onReset={() => setState((s) => ({ ...s, currentCount: 0 }))}
        />

        {!focus && (
          <Link to="/stats" className="daily" title="View statistics">
            <ChartNoAxesColumn size={20} />
            <div className="flex-1">
              <div className="flex justify-between mb-2">
                <span>Daily goal</span>
                <span className="tabular-nums">
                  <strong>{today}</strong> / {goal}
                </span>
              </div>
              <div className="meter">
                <div style={{ width: Math.min(100, (today / goal) * 100) + "%" }} />
              </div>
            </div>
            <ChevronRight size={16} />
          </Link>
        )}
      </main>
      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        streak={state.streak}
        todayCount={today}
        dailyGoal={state.settings.dailyGoal ?? 100}
      />
    </>
  );
}
