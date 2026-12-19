import { isSwipe } from "@/lib/gestures";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import numerals from "@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2?url";
import { Menu, ChevronDown, Target } from "lucide-react";

import { SideDrawer } from "@/components/SideDrawer";
import { DhikrCounter } from "@/components/DhikrCounter";
import {
  recordCount,
  undoCount,
  type CountChange,
  useDhikrStore,
  vibrate,
  type AppState,
} from "@/lib/dhikr-store";
import { chooseNextDhikr, resolveActivePack } from "@/lib/active-pack";

export const Route = createFileRoute("/")({
  component: DhikrPage,
  head: () => ({
    links: [
      { rel: "preload", as: "font", type: "font/woff2", href: numerals, crossOrigin: "anonymous" },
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
  const [focus, setFocus] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  useEffect(() => {
    if (!focus) return;
    document.querySelector<HTMLButtonElement>(".exit-focus")?.focus({ preventScroll: true });
    return () => {
      requestAnimationFrame(() =>
        document
          .querySelector<HTMLButtonElement>('.session [aria-label="Open menu"]')
          ?.focus({ preventScroll: true }),
      );
    };
  }, [focus]);
  const direction = useRef<"left" | "right" | null>(null);

  const pack = resolveActivePack(state);
  const dhikrs = pack.dhikrs;
  const safeIndex = dhikrs.length > 0 ? state.currentIndex % dhikrs.length : 0;
  const current = dhikrs.find((d) => d.id === state.currentDhikrId) ?? dhikrs[safeIndex];
  const goldMode = state.settings.dhulHijjahMode;

  const today = Object.values(state.todayCounts).reduce((sum, n) => sum + n, 0);
  const goal = state.settings.dailyGoal || 100;
  const last = useRef<CountChange | null>(null);
  const [announcement, announce] = useState("");
  function undo() {
    direction.current = null;
    const change = last.current;
    if (!change) return;
    const result = setState((s) => undoCount(s, change));
    last.current = null;
    if (result === change.before) announce("Last count undone");
  }
  const gesture = useRef<{ x: number; y: number; time: number; verse: HTMLElement | null } | null>(
    null,
  );
  const moved = useRef(false);
  const switchDhikr = (dx: number) => {
    if (dhikrs.length < 2) return;
    direction.current = dx < 0 ? "left" : "right";
    if (state.settings.vibration) vibrate(10);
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

  function settleSwipe(committed = false) {
    const verse = gesture.current?.verse;
    if (verse?.style.transform) {
      const from = verse.style.transform;
      verse.style.removeProperty("transform");
      if (!committed)
        verse.animate?.([{ transform: from }, { transform: "none" }], {
          duration: 145,
          easing: "ease-out",
        });
    }
    gesture.current = null;
  }
  function trackSwipe(e: React.TouchEvent<HTMLElement>) {
    const start = gesture.current;
    if (!start) return;
    if (e.touches.length !== 1) {
      moved.current = true;
      settleSwipe();
      return;
    }
    const dx = e.touches[0].clientX - start.x;
    const dy = e.touches[0].clientY - start.y;
    if (Math.hypot(dx, dy) <= 10 && !moved.current) return;
    moved.current = true;
    if (Math.abs(dy) > Math.abs(dx) * 1.25) {
      settleSwipe();
      return;
    }
    const verse = start.verse;
    if (!verse || dhikrs.length < 2 || (start.x < 40 && dx > 0 && !focus)) return;
    // Track only the text layer, without invalidating the whole session on every move.
    if (!verse.style.transform) verse.getAnimations().forEach((a) => a.cancel());
    verse.style.transform = "translate3d(" + 80 * Math.tanh(dx / 88) + "px,0,0)";
  }
  function startSwipe(e: React.TouchEvent<HTMLElement>) {
    settleSwipe();
    moved.current = e.touches.length !== 1;
    if (moved.current || !e.currentTarget.contains(e.target as Node)) return;
    const { clientX: x, clientY: y } = e.touches[0];
    if (import.meta.env.MODE === "android" && (x < 22 || x > window.innerWidth - 22)) return;
    const verse = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? null
      : e.currentTarget.querySelector<HTMLElement>(".verse");
    gesture.current = { x, y, time: e.timeStamp, verse };
  }
  function endSwipe(e: React.TouchEvent<HTMLElement>) {
    const start = gesture.current;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    moved.current ||= Math.hypot(dx, dy) > 10;
    const drawer = dx > 0 && start.x < 40 && !focus;
    const commit = isSwipe(dx, dy, e.timeStamp - start.time) && (drawer || dhikrs.length > 1);
    settleSwipe(commit);
    if (!commit) return;
    if (drawer) setDrawerOpen(true);
    else switchDhikr(dx);
  }
  const keys = useEffectEvent((e: KeyboardEvent) => {
    if (drawerOpen || document.querySelector('[role="dialog"]')) return;
    if (
      e.target instanceof HTMLElement &&
      e.target.closest("input,textarea,select,[contenteditable=true]")
    )
      return;
    if (
      (e.ctrlKey || e.metaKey) &&
      !e.shiftKey &&
      e.key.toLowerCase() === "z" &&
      last.current?.after === state
    ) {
      e.preventDefault();
      if (!e.repeat) undo();
      return;
    }
    if (e.altKey || e.metaKey || e.ctrlKey || e.repeat) return;
    if (
      e.code === "Space" &&
      (e.target === document.body || e.target === document.documentElement)
    ) {
      e.preventDefault();
      document.querySelector<HTMLButtonElement>(".counter")?.click();
    }
    if (e.key === "Escape") setFocus(false);
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      switchDhikr(e.key === "ArrowLeft" ? 1 : -1);
    }
  });
  useEffect(() => {
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
    // Effect Events always read the latest session. Rebinding on each count is unnecessary.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleTap() {
    announce("");
    const after = setState((s) => {
      const change = recordCount(s);
      last.current = change;
      return change.after;
    });
    const complete = after.currentCount === 0 && last.current?.before !== after;
    if (complete) direction.current = "left";
    return complete;
  }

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
        onTouchMove={trackSwipe}
        onTouchEnd={endSwipe}
        onTouchCancel={() => {
          settleSwipe();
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
          {focus && <h1 className="sr-only">NeverForgetDhikr focus mode</h1>}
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
              <h1 className="pack-heading">
                <Link className="pack" to="/library">
                  <span className="truncate">{goldMode ? "Dhul Hijjah" : pack.name}</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </Link>
              </h1>
            </>
          )}
          {focus && (
            <button className="exit-focus" onClick={() => setFocus(false)}>
              Exit focus mode
            </button>
          )}
        </header>
        <DhikrCounter
          focus={focus}
          onSwitch={switchDhikr}
          dhikr={current}
          count={state.currentCount}
          goldMode={goldMode}
          direction={direction}
          onTap={handleTap}
          onUndo={last.current?.after === state ? undo : undefined}
          sound={state.settings.sound}
          vibration={state.settings.vibration}
          announcement={announcement}
          totalDhikrs={dhikrs.length}
          onReset={() => {
            announce("");
            last.current = null;
            setState((s) => ({ ...s, currentCount: 0 }));
          }}
        />

        {!focus && (
          <Link to="/stats" className="daily" title="View statistics">
            <Target size={18} />
            <span>Daily goal</span>
            <div className="meter">
              <div style={{ width: Math.min(100, (today / goal) * 100) + "%" }} />
            </div>
            <span className="tabular-nums">
              <strong>{today}</strong> / {goal}
            </span>
          </Link>
        )}
      </main>
      <SideDrawer
        onFocusMode={() => {
          setDrawerOpen(false);
          setFocus(true);
        }}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        streak={state.streak}
        todayCount={today}
        dailyGoal={state.settings.dailyGoal ?? 100}
      />
    </>
  );
}
