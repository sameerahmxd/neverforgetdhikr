import { Link, useLocation } from "@tanstack/react-router";
import { Home, BarChart3, Settings, Flame, X, Library, Heart, BookOpen } from "lucide-react";
import { useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  streak: number;
  todayCount: number;
  dailyGoal: number;
}

const items = [
  { to: "/", label: "Dhikr", icon: Home },
  { to: "/library", label: "Library", icon: Library },
  { to: "/duas", label: "Duas", icon: Heart },
  { to: "/names", label: "99 Names", icon: BookOpen },
  { to: "/stats", label: "Statistics", icon: BarChart3 },
  { to: "/settings", label: "Customize", icon: Settings },
] as const;

export function SideDrawer({ open, onClose, streak, todayCount, dailyGoal }: Props) {
  const location = useLocation();
  const goalProgress = Math.min(todayCount / (dailyGoal || 100), 1);
  const goalMet = todayCount >= (dailyGoal || 100);

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-border shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Dhikr</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Remembrance of Allah</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 -mr-2 rounded-full hover:bg-accent transition-colors"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mb-8 rounded-2xl bg-gradient-primary/10 border border-primary/20 p-4">
            <div className="flex items-center gap-2 text-gold">
              <Flame className="h-4 w-4 fill-current text-gold" />
              <span className="text-xs uppercase tracking-wider">Streak</span>
            </div>
            <p className="mt-1 text-3xl font-light">
              {streak} <span className="text-sm text-muted-foreground">days</span>
            </p>
            <div className="mt-2 w-full h-1 rounded-full bg-border overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${goalProgress * 100}%`,
                  background: goalMet ? "var(--gold)" : "var(--primary)",
                }}
              />
            </div>
            <p className="text-[10px] text-muted-foreground/60 mt-1">
              {goalMet ? "Goal reached 🎉" : `${todayCount} / ${dailyGoal || 100} today`}
            </p>
          </div>

          <nav className="flex flex-col gap-1">
            {items.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm hover:bg-accent transition-colors"
                activeProps={{ className: "bg-accent text-foreground" }}
                activeOptions={{ exact: to === "/" }}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>

          <p className="mt-auto text-[10px] text-muted-foreground/60 text-center">
            "And remember Allah often" — Qur'an 33:41
          </p>
        </div>
      </aside>
    </>
  );
}
