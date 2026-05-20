import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, Sparkles } from "lucide-react";
import { SideDrawer } from "@/components/SideDrawer";
import { DhikrCounter } from "@/components/DhikrCounter";
import {
  DHUL_HIJJAH_DHIKRS,
  isDhulHijjahFirst10,
  updateStreak,
  useDhikrStore,
  vibrate,
} from "@/lib/dhikr-store";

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

  const dhikrs = goldMode ? DHUL_HIJJAH_DHIKRS : state.dhikrs;
  const current = dhikrs[state.currentIndex % dhikrs.length];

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
      if (dx > 0 && touchStartX.current < 40) setDrawerOpen(true);
      else if (dx < 0 && drawerOpen) setDrawerOpen(false);
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handleTap = () => {
    setState((s) => {
      const active = goldMode ? DHUL_HIJJAH_DHIKRS : s.dhikrs;
      const cur = active[s.currentIndex % active.length];
      const newCount = s.currentCount + 1;
      const todayCounts = {
        ...s.todayCounts,
        [cur.id]: (s.todayCounts[cur.id] ?? 0) + 1,
      };
      let next = { ...s, currentCount: newCount, todayCounts };
      next = updateStreak(next);

      if (newCount >= cur.target) {
        // Advance to next dhikr after a brief moment of completion
        setTimeout(() => {
          vibrate([20, 40, 20]);
        }, 0);
        return {
          ...next,
          currentCount: 0,
          currentIndex: (s.currentIndex + 1) % active.length,
        };
      }
      return next;
    });
  };

  // Reset to first dhikr when entering/leaving gold mode
  useEffect(() => {
    setState((s) => ({ ...s, currentIndex: 0, currentCount: 0 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goldMode]);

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
        {goldMode && (
          <div className="flex items-center gap-1.5 text-gold text-xs uppercase tracking-widest animate-shimmer-gold">
            <Sparkles className="h-3.5 w-3.5" />
            Dhul Hijjah
          </div>
        )}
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
