import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Flame } from "lucide-react";
import { useDhikrStore, DHUL_HIJJAH_DHIKRS, isDhulHijjahFirst10 } from "@/lib/dhikr-store";

export const Route = createFileRoute("/stats")({
  component: StatsPage,
  head: () => ({
    meta: [
      { title: "Statistics — Dhikr" },
      { name: "description", content: "See your dhikr count for today and your daily streak." },
    ],
  }),
});

function StatsPage() {
  const { state } = useDhikrStore();
  const goldMode = isDhulHijjahFirst10();
  const list = goldMode ? DHUL_HIJJAH_DHIKRS : state.dhikrs;
  const total = Object.values(state.todayCounts).reduce((a, b) => a + b, 0);

  return (
    <main className="min-h-dvh px-6 py-6 max-w-md mx-auto">
      <header className="flex items-center gap-2 mb-10">
        <Link
          to="/"
          className="p-2 -ml-2 rounded-full hover:bg-accent transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-lg font-medium tracking-tight">Statistics</h1>
      </header>

      <section className="rounded-3xl bg-card border border-border p-8 text-center mb-6 animate-fade-slide-up">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Today</p>
        <p className="mt-3 text-6xl font-extralight tabular-nums text-primary">{total}</p>
        <p className="mt-2 text-xs text-muted-foreground">Total dhikr</p>
      </section>

      <section className="rounded-3xl bg-card border border-border p-6 mb-6 flex items-center justify-between animate-fade-slide-up">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Current streak</p>
          <p className="text-3xl font-light mt-1 tabular-nums">
            {state.streak} <span className="text-sm text-muted-foreground">days</span>
          </p>
        </div>
        <Flame className="h-8 w-8 text-gold" />
      </section>

      <section className="space-y-2 animate-fade-slide-up">
        <p className="text-xs uppercase tracking-widest text-muted-foreground px-2 mb-2">
          Today's breakdown
        </p>
        {list.map((d) => {
          const c = state.todayCounts[d.id] ?? 0;
          return (
            <div
              key={d.id}
              className="flex items-center justify-between rounded-2xl bg-card/60 border border-border px-5 py-4"
            >
              <div>
                <p className="font-arabic text-xl" dir="rtl">
                  {d.arabic}
                </p>
                <p className="text-xs text-muted-foreground">{d.transliteration}</p>
              </div>
              <p className="text-2xl font-light tabular-nums text-primary">{c}</p>
            </div>
          );
        })}
      </section>
    </main>
  );
}
