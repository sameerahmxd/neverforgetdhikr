import { createFileRoute, Link } from "@tanstack/react-router";
import { useDhikrStore } from "@/lib/dhikr-store";
import { Bookmark, ArrowLeft, ClipboardCopy, Check } from "lucide-react";
import { useMemo, useState } from "react";
import { DUAS, DUA_CATEGORIES } from "@/lib/duas";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/duas")({
  component: DuasPage,
  head: () => ({
    meta: [
      { property: "og:title", content: "Daily Duas — NeverForgetDhikr" },
      {
        property: "og:description",
        content:
          "A collection of authentic prophetic supplications for morning, evening, protection, gratitude, and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { title: "Daily Duas — NeverForgetDhikr" },
      { name: "twitter:title", content: "Daily Duas — NeverForgetDhikr" },
      {
        name: "description",
        content:
          "A collection of authentic prophetic supplications for morning, evening, protection, gratitude, and more.",
      },
    ],
  }),
});

function DuasPage() {
  const [activeCat, setActiveCat] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { state, setState } = useDhikrStore();
  const saved = state.settings.duaBookmarks;
  const filtered = useMemo(() => {
    if (activeCat === "all") return DUAS;
    if (activeCat === "saved") return DUAS.filter((d) => saved?.includes(d.id));
    return DUAS.filter((d) => d.category === activeCat);
  }, [activeCat, saved]);

  const categoryLabel = (id: string) => DUA_CATEGORIES.find((c) => c.id === id);

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <main className="page duas">
      <header className="flex items-center gap-3 mb-6">
        <Link
          to="/"
          className="p-2 -ml-2 rounded-full hover:bg-accent/50 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5 text-muted-foreground" />
        </Link>
        <div className="flex-1">
          <h1 className="text-lg font-semibold tracking-tight">Daily Duas</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Prophetic supplications</p>
        </div>
      </header>

      <div className="mb-4 overflow-x-auto scrollbar-thin">
        <div className="flex gap-2 min-w-max pb-2">
          <button
            aria-pressed={activeCat === "all"}
            onClick={() => setActiveCat("all")}
            className={cn(
              "text-sm px-4 py-2 rounded-full border transition-colors whitespace-nowrap",
              activeCat === "all"
                ? "bg-primary/20 border-primary/50 text-foreground"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            All
          </button>
          <button
            className="text-sm px-4 rounded-full border"
            aria-pressed={activeCat === "saved"}
            onClick={() => setActiveCat("saved")}
          >
            Saved
          </button>
          {DUA_CATEGORIES.map((c) => (
            <button
              key={c.id}
              aria-pressed={activeCat === c.id}
              onClick={() => setActiveCat(c.id)}
              className={cn(
                "text-sm px-4 py-2 rounded-full border transition-colors whitespace-nowrap",
                activeCat === c.id
                  ? "bg-primary/20 border-primary/50 text-foreground"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        {!filtered.length && (
          <p className="py-6 text-muted-foreground">Bookmark a dua to find it here.</p>
        )}
        {filtered.map((d) => {
          const marked = saved?.includes(d.id) ?? false;
          const cat = categoryLabel(d.category);
          const isCopied = copiedId === d.id;
          const clipText = `${d.arabic}\n\n${d.transliteration}\n\n${d.meaning}`;
          return (
            <article key={d.id} className="border-t py-6">
              <div className="flex items-center justify-between text-xs text-gold tracking-widest uppercase">
                <span className="mr-auto">{cat?.name}</span>
                <button
                  aria-pressed={marked}
                  aria-label={marked ? "Remove bookmark" : "Bookmark dua"}
                  onClick={() =>
                    setState((s) => {
                      const ids = s.settings.duaBookmarks ?? [];
                      return {
                        ...s,
                        settings: {
                          ...s.settings,
                          duaBookmarks: ids.includes(d.id)
                            ? ids.filter((id) => id !== d.id)
                            : [...ids, d.id],
                        },
                      };
                    })
                  }
                >
                  <Bookmark size={18} fill={marked ? "currentColor" : "none"} />
                </button>
                <button
                  onClick={() => copy(d.id, clipText)}
                  className="p-1.5 rounded-full hover:bg-accent/50 transition-colors text-muted-foreground hover:text-foreground"
                  aria-label="Copy dua"
                >
                  {isCopied ? (
                    <Check className="h-4 w-4 text-gold" />
                  ) : (
                    <ClipboardCopy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <p
                className="font-arabic text-[1.7rem] text-right my-2"
                dir="rtl"
                lang="ar"
                style={{ lineHeight: 2.1, wordSpacing: "0.05em" }}
              >
                {d.arabic}
              </p>
              <p className="text-base leading-7 mt-3">{d.transliteration}</p>
              <p className="text-sm leading-6 text-muted-foreground mt-2">{d.meaning}</p>
              <span className="text-xs mt-4 inline-block text-gold">{d.source}</span>

              {isCopied && (
                <div className="ml-3 text-xs uppercase tracking-widest text-gold animate-fade-slide-up">
                  Copied!
                </div>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}
