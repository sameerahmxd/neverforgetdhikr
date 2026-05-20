import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, Sparkles, Library } from "lucide-react";
import { SideDrawer } from "@/components/SideDrawer";
import { DhikrCounter } from "@/components/DhikrCounter";
import {
  isDhulHijjahFirst10,
  updateStreak,
  useDhikrStore,
} from "@/lib/dhikr-store";
import { resolveActivePack } from "@/lib/active-pack";

export const Route = createFileRoute("/")({
  component: DhikrPage,
  head: () => ({
    meta: [
      { title: "Dhikr — Peaceful Remembrance of Allah" },
      {
        name: "description",
        content:
          "A minimal, distraction-free dhikr counter to support your daily remembrance of Allah. Installable as a PWA.",
      },
    ],
  }),
});

function DhikrPage() {
  const { state, setState } = useDhikrStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [goldMode] = useState(() => isDhulHijjahFirst10());

  const pack = resolveActivePack(state, goldMode);
  const dhikrs = pack.dhikrs;
  const safeIndex = dhikrs.length > 0 ? state.currentIndex % dhikrs.length : 0;
  const current = dhikrs[safeIndex];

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
        // Swipe left/right to navigate dhikr within pack
        setState((s) => {
          const len = dhikrs.length;
          const nextIndex =
            dx < 0
              ? (s.currentIndex + 1) % len
              : (s.currentIndex - 1 + len) % len;
          return { ...s, currentIndex: nextIndex, currentCount: 0 };
        });
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handleTap = () => {
    setState((s) => {
      const active = resolveActivePack(s, goldMode).dhikrs;
      if (active.length === 0) return s;
      const idx = s.currentIndex % active.length;
      const cur = active[idx];
      const newCount = s.currentCount + 1;
      const todayCounts = {
        ...s.todayCounts,
        [cur.id]: (s.todayCounts[cur.id] ?? 0) + 1,
      };
      let next = { ...s, currentCount: newCount, todayCounts };
      next = updateStreak(next);

      if (newCount >= cur.target) {
        return {
          ...next,
          currentCount: 0,
          currentIndex: (idx + 1) % active.length,
        };
      }
      return next;
    });
  };

  // Reset to first dhikr when entering/leaving gold mode or pack
  useEffect(() => {
    setState((s) => ({ ...s, currentIndex: 0, currentCount: 0 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goldMode, pack.id]);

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
        onTap={handleTap}
      />

      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} streak={state.streak} />
    </main>
  );
}
