import { Reference } from "@/components/Reference";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { NAMES_OF_ALLAH, type NameOfAllah } from "@/lib/names-of-allah";
import { useDhikrStore, type Dhikr } from "@/lib/dhikr-store";
import { MY_DHIKRS_PACK_ID } from "@/lib/active-pack";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/names")({
  component: NamesPage,
  head: () => ({
    meta: [
      { property: "og:title", content: "99 Names of Allah — NeverForgetDhikr" },
      {
        property: "og:description",
        content:
          "Explore the 99 beautiful names of Allah (Asma ul Husna) with Arabic, transliteration, and meaning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "99 Names of Allah — NeverForgetDhikr" },
      { name: "twitter:title", content: "99 Names of Allah — NeverForgetDhikr" },
      {
        name: "description",
        content:
          "Explore the 99 beautiful names of Allah (Asma ul Husna) with Arabic, transliteration, and meaning.",
      },
    ],
  }),
});

function NamesPage() {
  const { setState } = useDhikrStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<number | null>(null);

  // Direct requests and history restoration need the full grid immediately.
  const [fullGrid, setFullGrid] = useState(
    () => typeof document === "undefined" || document.documentElement.dataset.navigation !== "PUSH",
  );
  useEffect(() => {
    if (fullGrid) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setFullGrid(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [fullGrid]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NAMES_OF_ALLAH;
    return NAMES_OF_ALLAH.filter(
      (n) =>
        n.transliteration.toLowerCase().includes(q) ||
        n.meaning.toLowerCase().includes(q) ||
        n.arabic.includes(query.trim()),
    );
  }, [query]);

  const countName = (name: NameOfAllah) => {
    const id = `name-${name.number}`;
    const dhikr: Dhikr = {
      id,
      arabic: name.arabic,
      transliteration: name.transliteration,
      meaning: name.meaning,
      target: 100,
    };
    setState((s) => {
      const existing = s.dhikrs.findIndex((d) => d.id === id);
      const dhikrs =
        existing >= 0 ? s.dhikrs.map((d, i) => (i === existing ? dhikr : d)) : [...s.dhikrs, dhikr];
      return {
        ...s,
        dhikrs,
        activePackId: MY_DHIKRS_PACK_ID,
        currentDhikrId: id,
        currentCount: 0,
      };
    });
    navigate({ to: "/" });
  };

  return (
    <main className="page names">
      <header className="flex items-center gap-3 mb-6">
        <Link
          to="/"
          className="p-2 -ml-2 rounded-full hover:bg-accent/50 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5 text-muted-foreground" />
        </Link>
        <div className="flex-1">
          <h1 className="font-arabic text-2xl text-gold leading-tight" dir="rtl" lang="ar">
            أسماء الله الحسنى
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">The 99 Beautiful Names of Allah</p>
        </div>
      </header>

      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search names"
            placeholder="Search a name…"
            className="w-full rounded-2xl bg-card border border-border pl-10 pr-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/40"
          />
        </div>
      </div>

      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
        {(fullGrid || query ? filtered : filtered.slice(0, 12)).map((n) => {
          const open = openId === n.number;
          return (
            <div key={n.number} className={cn("name", open && "col-span-full")}>
              <button
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : n.number)}
                className="w-full p-3"
              >
                <div className="text-xs text-muted-foreground tracking-widest">
                  {String(n.number).padStart(2, "0")}
                </div>
                <div
                  className={cn(
                    "font-arabic mt-1 text-center",
                    open
                      ? "text-4xl text-gold animate-fade-slide-up py-3"
                      : "text-3xl text-foreground",
                  )}
                  dir="rtl"
                  lang="ar"
                  style={{ lineHeight: 1.8 }}
                >
                  {n.arabic}
                </div>
                <div className="text-sm text-foreground/90 mt-2 text-center">
                  {n.transliteration}
                </div>
                <div
                  className={cn(
                    "text-xs text-muted-foreground text-center mt-1",
                    !open && "line-clamp-2",
                  )}
                >
                  {n.meaning}
                </div>
              </button>
              {open && (
                <div className="my-4 flex justify-center">
                  <Reference entry={{ ...n, id: "name-" + n.number, target: 100 }} />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      countName(n);
                    }}
                    className="text-xs uppercase tracking-widest border border-gold/60 text-gold rounded-full px-4 py-2 hover:bg-gold/10 transition-colors"
                  >
                    Count this Name
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-sm text-muted-foreground mt-10">No names match "{query}".</p>
      )}
    </main>
  );
}
