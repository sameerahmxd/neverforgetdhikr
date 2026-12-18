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
  const path = useLocation({ select: (location) => location.pathname });
  const index = routes.findIndex(([to]) => to === path);
  return (
    <nav aria-label="Main navigation" className="dock">
      {index >= 0 && (
        <span className="indicator" style={{ transform: "translateX(" + 100 * index + "%)" }} />
      )}
      {routes.map(([to, label, Icon]) => (
        <Link key={to} to={to} activeOptions={{ exact: true }}>
          <Icon size={22} strokeWidth={1.65} />
          {label}
        </Link>
      ))}
    </nav>
  );
}
