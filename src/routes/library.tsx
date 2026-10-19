import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, Plus, Trash2, Sparkles, Search, Star, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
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
      { property: "og:title", content: "Library — Dhikr" },
      { property: "og:description", content: "Browse authentic adhkar by category, search any dhikr, mark favorites, and manage custom packs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { title: "Library — Dhikr" },
      {
        name: "description",
        content:
          "Browse authentic adhkar by category, search any dhikr, mark favorites, and manage custom packs.",
      },
    ],
  }),
});

function LibraryPage() {
  const { state, setState } = useDhikrStore();
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);

  const filteredPacks = useMemo(() => {
    if (activeCat === "All") return LIBRARY_PACKS;
    return LIBRARY_PACKS.filter((p) => p.category === activeCat);
  }, [activeCat]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return DHIKR_DATABASE.filter(
      (d) =>
        d.transliteration.toLowerCase().includes(q) ||
        d.meaning.toLowerCase().includes(q) ||
        d.arabic.includes(query.trim())
    ).slice(0, 40);
  }, [query]);

  const selectPack = (id: string) => {
    setState((s) => ({ ...s, activePackId: id, currentCount: 0, currentDhikrId: undefined }));
    navigate({ to: "/" });
  };

  const startDhikr = (id: string, category?: string) => {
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

  return (
    <main className="min-h-dvh px-5 py-6 max-w-md mx-auto pb-32">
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
          {openCategoryMeta ? (
            <><span className="text-3xl mr-2">{openCategoryMeta.emoji}</span>{openCategoryMeta.name}</>
          ) : "Library"}
        </h1>
      </header>

      {/* Category detail view */}
      {openCategoryId ? (
        <div className="space-y-3">
          <h1 className="sr-only">{openCategoryMeta?.name}</h1>
          <p className="text-xs text-muted-foreground px-1 mb-1">
            {openCategoryMeta?.description}
          </p>
          <p className="text-xs text-muted-foreground/60 px-1 mb-4">
            {openCategoryDhikrs.length} adhkar in this category
          </p>
          <button
            onClick={() => selectPack(openCategoryId)}
            className="w-full rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-foreground hover:bg-primary/15 transition-colors flex items-center justify-between"
          >
            <span>{openCategoryMeta?.emoji} Start this category</span>
            <ChevronRight className="h-4 w-4" />
          </button>
          {openCategoryDhikrs.map((d) => {
            const fav = state.settings.favoriteDhikrIds.includes(d.id);
            return (
              <div
                key={d.id}
                className="rounded-2xl border border-border bg-card p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <p
                    dir="rtl"
                    className="font-arabic text-2xl leading-snug flex-1 break-words"
                  >
                    {d.arabic}
                  </p>
                  <button
                    onClick={() => toggleFavoriteDhikr(d.id)}
                    aria-label={fav ? "Remove favorite" : "Add favorite"}
                    className="p-1 -mt-1"
                  >
                    <Star
                      className={`h-4 w-4 ${
                        fav ? "fill-gold text-gold" : "text-muted-foreground"
                      }`}
                    />
                  </button>
                </div>
                <p className="text-sm text-foreground/90">{d.transliteration}</p>
                <p className="text-xs text-muted-foreground">{d.meaning}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground/70">
                    Target {d.target}
                  </span>
                  <button
                    onClick={() => startDhikr(d.id, d.category)}
                    className="text-xs rounded-full border border-border px-3 py-1 hover:border-primary/50 transition-colors"
                  >
                    Start
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <>
          {/* Search */}
          <label className="flex items-center gap-2 rounded-full border border-border bg-input px-3 py-2 mb-4">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search adhkar, meaning, Arabic…"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>

          {query.trim() ? (
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-widest text-muted-foreground px-1">
                {searchResults.length} results
              </p>
              {searchResults.map((d) => {
                const fav = state.settings.favoriteDhikrIds.includes(d.id);
                return (
                  <button
                    key={d.id}
                    onClick={() => startDhikr(d.id, d.category)}
                    className="w-full text-left rounded-2xl border border-border bg-card p-3 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p dir="rtl" className="font-arabic text-lg truncate">
                          {d.arabic}
                        </p>
                        <p className="text-xs text-foreground/80 mt-0.5 truncate">
                          {d.transliteration}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5 truncate">
                          {d.meaning}
                        </p>
                        <span className="text-[9px] uppercase tracking-widest text-muted-foreground/50 mt-1 block">
                          {CATEGORY_DEFINITIONS.find((c) => c.id === d.category)?.name}
                        </span>
                      </div>
                      <Star
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavoriteDhikr(d.id);
                        }}
                        className={`h-4 w-4 mt-1 cursor-pointer ${
                          fav ? "fill-gold text-gold" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
              {searchResults.length === 0 && (
                <p className="text-xs text-muted-foreground/70 text-center py-6 italic">
                  No matches. Try a different word.
                </p>
              )}
            </div>
          ) : (
            <>
              <p className="text-xs text-muted-foreground px-1 mb-5">
                Authentic adhkar grouped by category. Tap a pack to begin, or open a
                category to browse every dhikr inside.
              </p>

              {/* Starred favorites */}
              {(() => {
                const favs = state.settings.favoriteDhikrIds
                  .map((id) => DHIKR_DATABASE.find((d) => d.id === id))
                  .filter((d): d is (typeof DHIKR_DATABASE)[number] => !!d);
                if (favs.length === 0) return null;
                return (
                  <section className="mb-6">
                    <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-2 px-1">
                      ★ Starred
                    </h2>
                    <div className="-mx-5 px-5 overflow-x-auto">
                      <div className="flex gap-2 w-max pb-2">
                        {favs.map((d) => (
                          <button
                            key={d.id}
                            onClick={() => startDhikr(d.id, d.category)}
                            className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs flex items-center gap-1.5 hover:border-primary/40 transition-colors"
                          >
                            <Star className="h-3 w-3 fill-gold text-gold" />
                            {d.transliteration}
                          </button>
                        ))}
                      </div>
                    </div>
                  </section>
                );
              })()}

              {/* Recently used */}
              {(() => {
                const recents = (state.recentDhikrIds ?? [])
                  .map((id) => DHIKR_DATABASE.find((d) => d.id === id))
                  .filter((d): d is (typeof DHIKR_DATABASE)[number] => !!d);
                if (recents.length === 0) return null;
                return (
                  <section className="mb-6">
                    <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-2 px-1">
                      🕐 Recently used
                    </h2>
                    <div className="-mx-5 px-5 overflow-x-auto">
                      <div className="flex gap-2 w-max pb-2">
                        {recents.map((d) => (
                          <button
                            key={d.id}
                            onClick={() => startDhikr(d.id, d.category)}
                            className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs flex items-center gap-1.5 hover:border-primary/40 transition-colors"
                          >
                            {d.transliteration}
                          </button>
                        ))}
                      </div>
                    </div>
                  </section>
                );
              })()}

              <div className="-mx-5 px-5 mb-6 overflow-x-auto">
                <div className="flex gap-2 w-max pb-2">
                  {["All", ...CATEGORIES].map((c) => {
                    const emoji =
                      c === "All"
                        ? null
                        : CATEGORY_DEFINITIONS.find((cd) => cd.name === c)?.emoji;
                    return (
                      <button
                        key={c}
                        onClick={() => setActiveCat(c)}
                        className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs transition-colors border flex items-center gap-1 ${
                          activeCat === c
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {emoji && <span>{emoji}</span>}
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                {filteredPacks.map((p) => {
                  const active = state.activePackId === p.id;
                  const browsable = CATEGORY_DEFINITIONS.some((c) => c.id === p.id);
                  return (
                    <div
                      key={p.id}
                      className={`rounded-2xl border transition-all ${
                        active
                          ? "bg-primary/10 border-primary/40 shadow-glow"
                          : "bg-card border-border"
                      }`}
                    >
                      <button
                        onClick={() => selectPack(p.id)}
                        className="w-full text-left p-4"
                      >
                        <div className="flex items-center gap-3">
                          {p.emoji && <span className="text-2xl shrink-0">{p.emoji}</span>}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-sm font-medium tracking-tight truncate">
                                {p.name}
                              </h3>
                              <span className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                {p.dhikrs.length} adhkar
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {p.description}
                            </p>
                            <p className="text-[10px] text-muted-foreground/70 mt-2 uppercase tracking-widest">
                              {p.category}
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
                          onClick={() => setOpenCategoryId(p.id)}
                          className="w-full flex items-center justify-between px-4 py-2 border-t border-border/60 text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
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
                        Your personal list · edit in Customize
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
                  <p className="text-xs text-muted-foreground/70 text-center py-4 italic">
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
