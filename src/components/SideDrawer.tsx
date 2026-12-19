import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { AppLogo } from "./AppLogo";
import { Link } from "@tanstack/react-router";
import { Home, BarChart3, Settings, Library, Heart, BookOpen, Moon } from "lucide-react";
import { useRef, memo } from "react";

interface Props {
  onFocusMode: () => void;
  open: boolean;
  onClose: () => void;
  streak: number;
  todayCount: number;
  dailyGoal: number;
}

const items = [
  { to: "/", label: "Dhikr", icon: Home },
  { to: "/library", label: "Dhikr library", icon: Library },
  { to: "/duas", label: "Duas", icon: Heart },
  { to: "/names", label: "Names of Allah", icon: BookOpen },
  { to: "/stats", label: "Statistics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

function Drawer({ onFocusMode, open, onClose, streak, todayCount, dailyGoal }: Props) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return (
    <Sheet
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <SheetContent
        side="left"
        className="drawer"
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          document.querySelector<HTMLButtonElement>('button[aria-label="Open menu"]')?.focus();
        }}
        onTouchStart={(e) => {
          start.current =
            e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const dx = start.current.x - e.changedTouches[0].clientX;
          if (dx > 48 && dx > 1.6 * Math.abs(start.current.y - e.changedTouches[0].clientY))
            onClose();
          start.current = null;
        }}
      >
        <SheetTitle className="wordmark">
          <AppLogo />
          NeverForgetDhikr
        </SheetTitle>
        <SheetDescription className="text-sm text-muted-foreground -mt-3">
          Remember Allah. Wherever life takes you.
        </SheetDescription>
        <nav className="flex flex-col gap-1">
          <button
            className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-accent"
            onClick={onFocusMode}
          >
            <Moon />
            Focus mode
          </button>
          {items.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              onClick={onClose}
              to={to}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm hover:bg-accent transition-colors"
              activeProps={{ className: "bg-accent text-gold" }}
              activeOptions={{ exact: to === "/" }}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto border-t pt-6 text-sm text-muted-foreground">
          <p className="flex justify-between">
            Today{" "}
            <span>
              {todayCount} / {dailyGoal || 100}
            </span>
          </p>
          <div className="meter my-3">
            <div style={{ width: Math.min(100, (todayCount / (dailyGoal || 100)) * 100) + "%" }} />
          </div>
          <p>{streak} day streak</p>
        </div>
        <p className="mt-6 text-xs text-muted-foreground text-center">
          "And remember Allah often" — Qur'an 33:41
        </p>
      </SheetContent>
    </Sheet>
  );
}

// The closed sheet has no visible stats. Read fresh props when it opens.
export const SideDrawer = memo(Drawer, (before, after) => !before.open && !after.open);
