import { useEffect } from "react";
import { Link, useLocation, useRouter } from "@tanstack/react-router";
import { CircleDot, Library, HandHeart, Flower, ChartNoAxesColumn, Settings2 } from "lucide-react";

const routes = [
  ["/", "Counter", CircleDot],
  ["/library", "Library", Library],
  ["/duas", "Duas", HandHeart],
  ["/names", "Names", Flower],
  ["/stats", "Stats", ChartNoAxesColumn],
  ["/settings", "Settings", Settings2],
] as const;

export function Dock() {
  const router = useRouter();
  useEffect(
    () =>
      router.subscribe("onBeforeNavigate", ({ fromLocation, toLocation }) => {
        const position = (path?: string) => routes.findIndex(([to]) => to === path);
        document.documentElement.dataset.direction =
          position(toLocation.pathname) < position(fromLocation?.pathname) ? "back" : "forward";
      }),
    [router],
  );
  // Warm one tab at a time after hydration. Respect restricted connections.
  useEffect(() => {
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;
    const queue = routes.filter(([to]) => to !== router.state.location.pathname);
    let stopped = false;
    let idle: number | undefined;
    let timer: number | undefined;
    function schedule() {
      if (stopped || !queue.length) return;
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(warm);
      } else timer = window.setTimeout(warm, 120);
    }
    function warm() {
      const next = queue.shift();
      if (stopped || !next) return;
      void router
        .preloadRoute({ to: next[0] })
        .catch(() => undefined)
        .finally(schedule);
    }
    schedule();
    return () => {
      stopped = true;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, [router]);
  const path = useLocation({ select: (location) => location.pathname });
  const index = routes.findIndex(([to]) => to === path);
  return (
    <nav aria-label="Main navigation" className="dock">
      {index >= 0 && (
        <span className="indicator" style={{ transform: "translateX(" + 100 * index + "%)" }} />
      )}
      {routes.map(([to, label, Icon]) => (
        <Link key={to} to={to} preload="intent" preloadDelay={40} activeOptions={{ exact: true }}>
          <Icon size={22} strokeWidth={1.65} />
          {label}
        </Link>
      ))}
    </nav>
  );
}
