import { index, catalogue, prayers, sameText } from "@/lib/catalogue";
import { Reference } from "@/components/Reference";
import { lazy, Suspense } from "react";
import { searchKey } from "@/lib/search";

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Plus,
  Trash2,
  Sparkles,
  X,
  Search,
  Star,
  ChevronRight,
} from "lucide-react";
import { useMemo, useState, useDeferredValue } from "react";
import {
  BALANCED_LIBRARY_PACK_ID,
  LIBRARY_PACKS,
  CATEGORIES,
  DHIKR_DATABASE,
  CATEGORY_DEFINITIONS,
} from "@/lib/dhikr-library";
import { MY_DHIKRS_PACK_ID } from "@/lib/active-pack";
import { useDhikrStore, type CustomPack } from "@/lib/dhikr-store";

export const Route = createFileRoute("/library")({
  component: LibraryPage,
  head: () => ({
    meta: [
      { property: "og:title", content: "Library — NeverForgetDhikr" },
      {
        property: "og:description",
        content:
          "Browse adhkar by category, search any dhikr, mark favorites, and manage custom packs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Library — NeverForgetDhikr" },
      { name: "twitter:title", content: "Library — NeverForgetDhikr" },
      {
        name: "description",
        content:
          "Browse adhkar by category, search any dhikr, mark favorites, and manage custom packs.",
      },
    ],
  }),
});

const loadReadings = () => import("@/components/Readings");
const Readings = lazy(async () => ({ default: (await loadReadings()).Readings }));

const choices = {
  Source: [...new Set(index.flatMap((r) => r.source))].sort(),
  Category: [...new Set(index.flatMap((r) => r.categories))].sort(),
  Authenticity: [...new Set(index.map((r) => r.status))].sort(),
  Occasion: [...new Set(index.map((r) => r.occasion).filter(Boolean))].sort(),
  Saved: ["Favourites", "Recently used"],
};
const initial = { Source: "", Category: "", Authenticity: "", Occasion: "", Saved: "" };
function LibraryPage() {
  const { state, setState } = useDhikrStore();
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState<string>("All");
  const [limit, setLimit] = useState(16);
  const [input, setQuery] = useState("");
  const query = useDeferredValue(input);
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);

  const filteredPacks = useMemo(() => {
    if (activeCat === "All") return LIBRARY_PACKS;
    return LIBRARY_PACKS.filter((p) => p.category === activeCat);
  }, [activeCat]);

  const [filters, setFilters] = useState(initial);
  const active = !!query.trim() || Object.values(filters).some(Boolean);
  const searchResults = useMemo(() => {
    if (!active) return [];
    const q = searchKey(query);
    const { Source, Category, Authenticity, Occasion, Saved } = filters;
    return index
      .filter(
        (r) =>
          (!Source || r.source.includes(Source)) &&
          (!Category || r.categories.includes(Category)) &&
          (!Authenticity || r.status === Authenticity) &&
          (!Occasion || r.occasion === Occasion) &&
          (!Saved ||
            (Saved === "Favourites"
              ? state.settings.favoriteDhikrIds.includes(r.entry.id) ||
                state.settings.duaBookmarks?.includes(r.entry.id)
              : state.recentDhikrIds?.includes(r.entry.id))) &&
          (!q || r.fields.some((f) => f.includes(q))),
      )
      .map((r) => r.entry);
  }, [active, query, filters, state.settings, state.recentDhikrIds]);
  const selectPack = (id: string) => {
    setState((s) => ({ ...s, activePackId: id, currentCount: 0, currentDhikrId: undefined }));
    navigate({ to: "/" });
  };

  const startDhikr = (id: string, category?: string) => {
    if (prayers.some((p) => p.id === id)) {
      const d = catalogue.find((d) => d.id === id)!;
      setState((s) => {
        const original = s.dhikrs.find((x) => x.id === id);
        const existing = s.dhikrs.find(
          (x) => sameText(x, d) && (x.id === id || x.id.startsWith("copy-")),
        );
        const copy = existing ?? (original ? { ...d, id: "copy-" + Date.now() } : d);
        return {
          ...s,
          dhikrs: existing ? s.dhikrs : [...s.dhikrs, copy],
          activePackId: MY_DHIKRS_PACK_ID,
          currentDhikrId: copy.id,
          currentCount: 0,
        };
      });
      navigate({ to: "/" });
      return;
    }
    setState((s) => ({
      ...s,
      activePackId: category ?? BALANCED_LIBRARY_PACK_ID,
      currentDhikrId: id,
      currentCount: 0,
    }));
    navigate({ to: "/" });
  };

  const toggleFavoriteDhikr = (id: string) => {
    setState((s) => ({
      ...s,
      settings: {
        ...s.settings,
        favoriteDhikrIds: s.settings.favoriteDhikrIds.includes(id)
          ? s.settings.favoriteDhikrIds.filter((x) => x !== id)
          : [...s.settings.favoriteDhikrIds, id],
      },
    }));
  };

  const createCustomPack = () => {
    const id = "p-" + Date.now();
    const pack: CustomPack = {
      id,
      name: "My Custom Pack",
      description: "",
      dhikrs: [
        {
          id: "subhanallah",
          arabic: "سُبْحَانَ ٱللَّٰهِ",
          transliteration: "SubhanAllah",
          meaning: "Glory be to Allah",
          target: 33,
        },
      ],
    };
    setState((s) => ({ ...s, customPacks: [...s.customPacks, pack] }));
  };

  const deleteCustomPack = (id: string) => {
    setState((s) => ({
      ...s,
      customPacks: s.customPacks.filter((p) => p.id !== id),
      activePackId: s.activePackId === "custom:" + id ? BALANCED_LIBRARY_PACK_ID : s.activePackId,
    }));
  };

  const openCategoryDhikrs = openCategoryId
    ? DHIKR_DATABASE.filter((d) => d.category === openCategoryId)
    : [];
  const openCategoryMeta = openCategoryId
    ? CATEGORY_DEFINITIONS.find((c) => c.id === openCategoryId)
    : undefined;

  const readings = (
    <Suspense
      fallback={
        <div role="status" className="py-4 text-muted-foreground">
          Loading readings…
        </div>
      }
    >
      <Readings
        entries={openCategoryId ? openCategoryDhikrs : searchResults.slice(0, limit)}
        favorites={state.settings.favoriteDhikrIds}
        toggle={toggleFavoriteDhikr}
        start={startDhikr}
      />
    </Suspense>
  );
  return (
    <main className="page library">
      <header className="flex items-center gap-2 mb-6">
        {openCategoryId ? (
          <button
            onClick={() => setOpenCategoryId(null)}
            className="p-2 -ml-2 rounded-full hover:bg-accent transition-colors"
            aria-label="Back to library"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        ) : (
          <Link
            to="/"
            className="p-2 -ml-2 rounded-full hover:bg-accent transition-colors"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
        )}
        <h1 className="text-lg font-medium tracking-tight">
          {openCategoryMeta ? openCategoryMeta.name : "Dhikr library"}
        </h1>
      </header>

      {/* Category detail view */}
      {openCategoryId ? (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground px-1 mb-1">{openCategoryMeta?.description}</p>
          <p className="text-xs text-muted-foreground px-1 mb-4">
            {openCategoryDhikrs.length} adhkar in this category
          </p>
          <button
            onClick={() => selectPack(openCategoryId)}
            className="w-full rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-foreground hover:bg-primary/15 transition-colors flex items-center justify-between"
          >
            <span>{openCategoryMeta?.emoji} Start this category</span>
            <ChevronRight className="h-4 w-4" />
          </button>
          {readings}
        </div>
      ) : (
        <>
          {/* Search */}
          <div className="search-glass">
            <Search size={19} />
            <input
              value={input}
              type="search"
              onFocus={() => void loadReadings().catch(() => undefined)}
              dir="auto"
              onChange={(e) => {
                setLimit(16);
                setQuery(e.target.value);
              }}
              aria-label="Search library"
              placeholder="Search adhkar…"
            />
            {input && (
              <button aria-label="Clear search" onClick={() => setQuery("")}>
                <X size={18} />
              </button>
            )}
          </div>

          <details className="filters my-3 text-sm">
            <summary className="cursor-pointer py-3">Filters · Source, category and more</summary>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(choices) as (keyof typeof choices)[]).map((k) => (
                <label key={k} className="min-w-0">
                  {k}
                  <select
                    value={filters[k]}
                    onChange={(e) => {
                      setLimit(16);
                      setFilters({ ...filters, [k]: e.target.value });
                    }}
                  >
                    <option value="">All</option>
                    {choices[k].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </details>
          <button
            className="text-sm text-primary mb-3 min-h-11"
            onClick={() => {
              setQuery("");
              setFilters(active ? initial : { ...initial, Source: "Quran" });
              setLimit(16);
            }}
          >
            {active ? "Clear all filters" : "Explore Quranic readings"}
          </button>
          <p className="text-xs text-muted-foreground mb-3">
            Themes are browsing aids. Numbers are personal goals. Open the book for evidence.
            Starting a dua adds it to My dhikrs.
          </p>
          {active ? (
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-widest text-muted-foreground px-1">
                <span role="status">
                  {searchResults.length} {searchResults.length === 1 ? "result" : "results"}
                </span>
              </p>
              {readings}
              {searchResults.length > limit && (
                <button className="start-reading w-full" onClick={() => setLimit((n) => n + 16)}>
                  Show more results
                </button>
              )}
              {searchResults.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-6 italic">
                  No matches. Try a different word or clear the filters.
                </p>
              )}
            </div>
          ) : (
            <>
              <p className="text-xs text-muted-foreground px-1 mb-5">
                Readings grouped by category. Tap a pack to begin, or open a category to browse
                every dhikr inside.
              </p>

              {/* Starred favorites */}
              {(() => {
                const favs = state.settings.favoriteDhikrIds
                  .map((id) => catalogue.find((d) => d.id === id))
                  .filter((d): d is (typeof DHIKR_DATABASE)[number] => !!d);
                if (favs.length === 0) return null;
                return (
                  <section className="mb-6">
                    <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-2 px-1">
                      Starred
                    </h2>
                    <div className="-mx-5 px-5 overflow-x-auto">
                      <div className="flex gap-2 w-max pb-2">
                        {favs.map((d) => (
                          <div key={d.id} className="flex items-center">
                            <Reference entry={d} />
                            <button
                              onClick={() => startDhikr(d.id, d.category)}
                              className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs flex items-center gap-1.5 hover:border-primary/40 transition-colors"
                            >
                              <Star className="h-3 w-3 fill-gold text-gold" />
                              {d.transliteration.slice(0, 48)}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                );
              })()}

              {/* Recently used */}
              {(() => {
                const recents = (state.recentDhikrIds ?? [])
                  .map((id) => catalogue.find((d) => d.id === id))
                  .filter((d): d is (typeof DHIKR_DATABASE)[number] => !!d);
                if (recents.length === 0) return null;
                return (
                  <section className="mb-6">
                    <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-2 px-1">
                      Recently used
                    </h2>
                    <div className="-mx-5 px-5 overflow-x-auto">
                      <div className="flex gap-2 w-max pb-2">
                        {recents.map((d) => (
                          <div key={d.id} className="flex items-center">
                            <Reference entry={d} />
                            <button
                              onClick={() => startDhikr(d.id, d.category)}
                              className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs flex items-center gap-1.5 hover:border-primary/40 transition-colors"
                            >
                              {d.transliteration.slice(0, 48)}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                );
              })()}

              <div className="-mx-5 px-5 mb-6 overflow-x-auto">
                <div className="flex gap-2 w-max pb-2">
                  {["All", ...CATEGORIES].map((c) => {
                    return (
                      <button
                        key={c}
                        aria-pressed={activeCat === c}
                        onClick={() => setActiveCat(c)}
                        className={`category shrink-0 rounded-full px-3.5 py-1.5 text-xs transition-colors border flex items-center gap-1 ${
                          activeCat === c
                            ? "border-transparent text-primary"
                            : "border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {activeCat === c && <span className="active-filter" />}
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <h2 className="sr-only">Dhikr packs</h2>
              <div className="relative">
                {filteredPacks.map((p, i) => {
                  const active = state.activePackId === p.id;
                  const browsable = CATEGORY_DEFINITIONS.some((c) => c.id === p.id);
                  return (
                    <div key={p.id} className="pack-row">
                      <button
                        aria-pressed={active}
                        onClick={() => selectPack(p.id)}
                        className="w-full text-left p-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="folio">{String(i + 1).padStart(2, "0")}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-base font-medium tracking-tight">{p.name}</h3>
                              <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                {p.dhikrs.length} adhkar
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {p.description}
                            </p>
                          </div>
                          {active && (
                            <div className="shrink-0 rounded-full bg-primary text-primary-foreground p-1">
                              <Check className="h-3 w-3" />
                            </div>
                          )}
                        </div>
                      </button>
                      {browsable && (
                        <button
                          aria-label={`Browse all ${p.name}`}
                          onClick={() => {
                            setOpenCategoryId(p.id);
                            window.scrollTo(0, 0);
                          }}
                          className="flex items-center gap-2 ml-auto px-4 text-sm text-gold"
                        >
                          Browse all
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <hr className="border-border/40 my-6" />
              <section className="mt-10">
                <div className="flex items-center justify-between mb-3 px-1">
                  <h2 className="text-xs uppercase tracking-widest text-muted-foreground">
                    Your packs
                  </h2>
                  <button
                    onClick={createCustomPack}
                    className="flex items-center gap-1 text-xs text-primary hover:text-primary/80"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    New
                  </button>
                </div>

                <button
                  onClick={() => selectPack(MY_DHIKRS_PACK_ID)}
                  className={`w-full text-left rounded-2xl border p-4 mb-3 transition-all ${
                    state.activePackId === MY_DHIKRS_PACK_ID
                      ? "bg-primary/10 border-primary/40"
                      : "bg-card border-border"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium">My Dhikrs</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Your personal list · edit in Settings
                      </p>
                    </div>
                    {state.activePackId === MY_DHIKRS_PACK_ID && (
                      <div className="rounded-full bg-primary text-primary-foreground p-1">
                        <Check className="h-3 w-3" />
                      </div>
                    )}
                  </div>
                </button>

                {state.customPacks.length === 0 && (
                  <p className="text-xs text-muted-foreground text-center py-4 italic">
                    Tap + New to build your own sequence of adhkar.
                  </p>
                )}

                {state.customPacks.map((p) => {
                  const id = "custom:" + p.id;
                  const active = state.activePackId === id;
                  return (
                    <div
                      key={p.id}
                      className={`rounded-2xl border p-4 mb-3 flex items-center justify-between gap-3 ${
                        active ? "bg-primary/10 border-primary/40" : "bg-card border-border"
                      }`}
                    >
                      <button onClick={() => selectPack(id)} className="flex-1 text-left">
                        <h3 className="text-sm font-medium flex items-center gap-1.5">
                          <Sparkles className="h-3 w-3 text-gold" />
                          {p.name}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {p.dhikrs.length} adhkar
                        </p>
                      </button>
                      <button
                        onClick={() => deleteCustomPack(p.id)}
                        aria-label="Delete pack"
                        className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </section>
            </>
          )}
        </>
      )}
    </main>
  );
}
