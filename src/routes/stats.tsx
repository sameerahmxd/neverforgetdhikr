import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Target, History, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { dayKey, useDhikrStore, computeTotalLifetime } from "@/lib/dhikr-store";
import { LIBRARY_PACKS } from "@/lib/dhikr-library";

export const Route = createFileRoute("/stats")({
  component: StatsPage,
  head: () => ({
    meta: [
      { property: "og:title", content: "Statistics — NeverForgetDhikr" },
      {
        property: "og:description",
        content: "See your dhikr count for today and your daily streak.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Statistics — NeverForgetDhikr" },
      { name: "twitter:title", content: "Statistics — NeverForgetDhikr" },
      { name: "description", content: "See your dhikr count for today and your daily streak." },
    ],
  }),
});

function StatsPage() {
  const { state, ready } = useDhikrStore();
  const total = Object.values(state.todayCounts).reduce((a, b) => a + b, 0);
  const goal = state.settings.dailyGoal ?? 100;
  const goalProgress = Math.min(total / goal, 1);
  const goalMet = total >= goal;
  const lifetime = computeTotalLifetime(state);

  const dhikrInfo = useMemo(() => {
    const map: Record<string, { arabic: string; transliteration: string }> = {};
    for (const p of LIBRARY_PACKS) {
      for (const d of p.dhikrs)
        map[d.id] = { arabic: d.arabic, transliteration: d.transliteration };
    }
    for (const d of state.dhikrs) {
      map[d.id] = { arabic: d.arabic, transliteration: d.transliteration };
    }
    for (const p of state.customPacks) {
      for (const d of p.dhikrs)
        map[d.id] = { arabic: d.arabic, transliteration: d.transliteration };
    }
    return map;
  }, [state.dhikrs, state.customPacks]);

  const breakdown = Object.entries(state.todayCounts)
    .filter(([, c]) => c > 0)
    .sort((a, b) => b[1] - a[1]);

  const last7 = useMemo(() => {
    const days: { label: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(state.todayKey + "T12:00:00");
      d.setDate(d.getDate() - i);
      const key = dayKey(d);
      const label = i === 0 ? "Today" : d.toLocaleDateString("en", { weekday: "short" });
      const counts = i === 0 ? state.todayCounts : (state.history[key] ?? {});
      const count = Object.values(counts).reduce((s, c) => s + c, 0);
      days.push({ label, count });
    }
    return days;
  }, [state.todayCounts, state.history, state.todayKey]);

  const maxDay = Math.max(...last7.map((d) => d.count), goal, 1);

  return (
    <main className="page stats">
      <header className="flex items-center gap-2 mb-8">
        <Link
          to="/"
          className="p-2 -ml-2 rounded-full hover:bg-accent transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-lg font-medium tracking-tight">Statistics</h1>
      </header>

      <section className="py-5 border-b mb-4 animate-fade-slide-up">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Today</p>
            <p className="mt-2 text-6xl font-counter tabular-nums text-primary">{total}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {goalMet ? "Daily goal reached" : `${goal - total} more to reach goal`}
            </p>
          </div>
          <div className="relative w-20 h-20">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill="none" stroke="var(--border)" strokeWidth="5" />
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke={goalMet ? "var(--gold)" : "var(--primary)"}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 34}
                strokeDashoffset={2 * Math.PI * 34 * (1 - goalProgress)}
                style={{ transition: "stroke-dashoffset 0.6s ease-out" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Target className={`h-4 w-4 ${goalMet ? "text-gold" : "text-muted-foreground"}`} />
              <span className="text-xs text-muted-foreground mt-0.5">{goal}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <section className="py-5 border-b flex flex-col justify-between animate-fade-slide-up">
          <CalendarDays className="h-5 w-5 text-gold" />
          <div className="mt-3">
            <p className="text-2xl font-light tabular-nums">{state.streak}</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mt-0.5">
              Day streak
            </p>
          </div>
        </section>
        <section className="py-5 border-b flex flex-col justify-between animate-fade-slide-up">
          <History className="h-5 w-5 text-primary" />
          <div className="mt-3">
            <p className="text-2xl font-light tabular-nums">{lifetime.toLocaleString()}</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mt-0.5">
              Lifetime
            </p>
          </div>
        </section>
      </div>

      <section className="py-5 border-b mb-4 animate-fade-slide-up">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Last 7 days</p>
        </div>
        <div className="flex items-end gap-1.5 h-28">
          {last7.map((day) => {
            const barH = Math.max((day.count / maxDay) * 100, day.count > 0 ? 4 : 0);
            const isToday = day.label === "Today";
            const metGoal = day.count >= goal;
            return (
              <div key={day.label} className="flex-1 h-full flex flex-col items-center gap-1">
                <span className="text-xs text-muted-foreground tabular-nums">{day.count}</span>
                <div className="w-full relative flex-1 flex items-end">
                  <div
                    className="w-full max-w-8 mx-auto rounded-t-md transition-all duration-700"
                    style={{
                      height: `${barH}%`,
                      minHeight: day.count > 0 ? "4px" : "0px",
                      background: metGoal
                        ? "var(--gold)"
                        : isToday
                          ? "var(--primary)"
                          : "var(--muted-foreground)",
                      opacity: isToday ? 1 : 0.7,
                    }}
                  />
                </div>
                <span
                  className={`day-label text-xs uppercase tracking-wide ${isToday ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {ready ? day.label : "—"}
                </span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-2 mt-3">
          <div className="w-2.5 h-2.5 rounded-sm" style={{ background: "var(--gold)" }} />
          <span className="text-xs text-muted-foreground">Goal reached</span>
          <div className="w-2.5 h-2.5 rounded-sm ml-3" style={{ background: "var(--primary)" }} />
          <span className="text-xs text-muted-foreground">Today</span>
        </div>
      </section>

      <section className="space-y-2 animate-fade-slide-up">
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
          Today's breakdown
        </p>
        {breakdown.length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-8 italic">
            No dhikr counted yet today.
          </p>
        )}
        {breakdown.map(([id, c]) => {
          const info = dhikrInfo[id];
          const pct = total > 0 ? (c / total) * 100 : 0;
          return (
            <div
              key={id}
              className="rounded-2xl bg-card/60 border border-border px-5 py-4 overflow-hidden relative"
            >
              <div
                className="absolute inset-y-0 left-0 bg-primary/5 transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
              <div className="relative flex items-center justify-between">
                <div className="min-w-0">
                  <p className="font-arabic text-xl truncate" dir="rtl" lang="ar">
                    {info?.arabic ?? id}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {info?.transliteration ?? ""}
                  </p>
                </div>
                <p className="text-2xl font-light tabular-nums text-primary">{c}</p>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
