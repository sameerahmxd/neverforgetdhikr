import { Reference } from "@/components/Reference";
import { pages } from "@/lib/pages";
import { Account } from "@/components/Account";
import { Backup } from "@/components/Backup";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  GripVertical,
  Plus,
  Trash2,
  RotateCcw,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { Dhikr, DEFAULT_DHIKRS, useDhikrStore, type RotationMode } from "@/lib/dhikr-store";
import { CATEGORY_DEFINITIONS, DHIKR_DATABASE, getDhikrsByCategory } from "@/lib/dhikr-library";
import { startupPackId } from "@/lib/active-pack";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
  head: () => ({
    meta: [
      { property: "og:title", content: "Settings — NeverForgetDhikr" },
      {
        property: "og:description",
        content: "Create, edit, reorder and set targets for your dhikr.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Settings — NeverForgetDhikr" },
      { name: "twitter:title", content: "Settings — NeverForgetDhikr" },
      { name: "description", content: "Create, edit, reorder and set targets for your dhikr." },
    ],
  }),
});

function SettingsPage() {
  const { state, setState } = useDhikrStore();
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [legacyTheme, setTheme] = useState("pearl");
  useEffect(() => setTheme(document.documentElement.dataset.theme || "pearl"), []);
  const theme = state.settings.theme ?? legacyTheme;
  function applyTheme(value: "pearl" | "charcoal" | "emerald" | "black" | "ivory") {
    setState((s) => ({ ...s, settings: { ...s.settings, theme: value } }));
    document.documentElement.dataset.theme = value;
    setTheme(value);
    try {
      localStorage.setItem("dhikr-theme", value);
    } catch {
      /* Session only */
    }
  }
  const [dragId, setDragId] = useState<string | null>(null);

  const update = (id: string, patch: Partial<Dhikr>) => {
    setState((s) => ({
      ...s,
      dhikrs: s.dhikrs.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    }));
  };

  const remove = (id: string) => {
    setState((s) => ({
      ...s,
      dhikrs: s.dhikrs.filter((d) => d.id !== id),
      currentIndex: 0,
      currentCount: 0,
    }));
  };

  const add = () => {
    const id = "custom-" + Date.now();
    setState((s) => ({
      ...s,
      dhikrs: [
        ...s.dhikrs,
        {
          id,
          arabic: "",
          transliteration: "New dhikr",
          meaning: "",
          target: 33,
        },
      ],
    }));
  };

  const reset = () => {
    setState((s) => ({
      ...s,
      dhikrs: DEFAULT_DHIKRS,
      currentIndex: 0,
      currentCount: 0,
    }));
  };

  const reorder = (overId: string, source = dragId) => {
    if (!source || source === overId) return;
    setState((s) => {
      const list = [...s.dhikrs];
      const from = list.findIndex((d) => d.id === source);
      const to = list.findIndex((d) => d.id === overId);
      if (from < 0 || to < 0) return s;
      const [item] = list.splice(from, 1);
      list.splice(to, 0, item);
      return { ...s, dhikrs: list };
    });
  };

  const toggleCategory = (id: string) => {
    setState((s) => {
      const enabled = s.settings.enabledCategories.includes(id)
        ? s.settings.enabledCategories.filter((category) => category !== id)
        : [...s.settings.enabledCategories, id];
      return {
        ...s,
        currentCount: 0,
        currentDhikrId: undefined,
        settings: {
          ...s.settings,
          enabledCategories: enabled.length > 0 ? enabled : s.settings.enabledCategories,
        },
      };
    });
  };

  const toggleFavorite = (id: string) => {
    setState((s) => ({
      ...s,
      currentDhikrId: undefined,
      settings: {
        ...s.settings,
        favoriteCategories: s.settings.favoriteCategories.includes(id)
          ? s.settings.favoriteCategories.filter((category) => category !== id)
          : [...s.settings.favoriteCategories, id],
      },
    }));
  };

  const setRotationMode = (mode: RotationMode) =>
    setState((s) => ({
      ...s,
      currentCount: 0,
      currentDhikrId: undefined,
      settings: { ...s.settings, rotationMode: mode },
    }));

  const toggleFavoritesOnly = () =>
    setState((s) => ({
      ...s,
      currentCount: 0,
      currentDhikrId: undefined,
      settings: { ...s.settings, favoritesOnly: !s.settings.favoritesOnly },
    }));

  const moveCategory = (id: string, dir: -1 | 1) =>
    setState((s) => {
      const order = s.settings.categoryOrder.filter((cid) =>
        CATEGORY_DEFINITIONS.some((c) => c.id === cid),
      );
      // Ensure all known categories appear in the order list.
      for (const cat of CATEGORY_DEFINITIONS) {
        if (!order.includes(cat.id)) order.push(cat.id);
      }
      const from = order.indexOf(id);
      const to = from + dir;
      if (from < 0 || to < 0 || to >= order.length) return s;
      [order[from], order[to]] = [order[to], order[from]];
      return { ...s, settings: { ...s.settings, categoryOrder: order } };
    });

  const orderedCategories = useMemo(() => {
    const order = state.settings.categoryOrder;
    const known = CATEGORY_DEFINITIONS.filter((c) => c.id !== "dhul-hijjah");
    return [...known].sort((a, b) => {
      const ia = order.indexOf(a.id);
      const ib = order.indexOf(b.id);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  }, [state.settings.categoryOrder]);

  const startupCategoryDhikrs = useMemo(() => {
    if (state.settings.startupCategory === "balanced") return DHIKR_DATABASE;
    return getDhikrsByCategory(state.settings.startupCategory);
  }, [state.settings.startupCategory]);

  return (
    <main className="page settings">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="p-2 -ml-2 rounded-full hover:bg-accent transition-colors"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-lg font-medium tracking-tight">Settings</h1>
        </div>
        <button
          onClick={() => {
            if (
              window.confirm(
                "Replace your personal dhikrs with the defaults and reset the current count?",
              )
            )
              reset();
          }}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </header>

      <Account />
      <details className="legal-links mb-6">
        <summary>Legal &amp; Information</summary>
        <nav className="grid gap-1">
          {(Object.keys(pages) as (keyof typeof pages)[]).map((k) => (
            <Link className="py-3 border-b" key={k} to={`/${k}`}>
              {pages[k]}
            </Link>
          ))}
        </nav>
      </details>
      <section>
        <h2>Appearance</h2>
        <div className="grid grid-cols-3 gap-2 mb-6">
          {(["pearl", "charcoal", "ivory", "emerald", "black"] as const).map((value) => (
            <button
              key={value}
              className="palette"
              aria-pressed={theme === value}
              onClick={() => applyTheme(value)}
            >
              <span data-swatch={value} />
              {value === "black" ? "OLED black" : value}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 text-sm">
          <span>Ambient animations</span>
          <button
            role="switch"
            aria-label="Ambient animations"
            aria-checked={state.settings.ambient !== false}
            className="rounded-full border px-3"
            onClick={() =>
              setState((s) => ({
                ...s,
                settings: { ...s.settings, ambient: s.settings.ambient === false },
              }))
            }
          >
            {state.settings.ambient === false ? "Off" : "On"}
          </button>
        </div>
      </section>
      <section>
        <h2>Feedback</h2>
        {(["sound", "vibration"] as const).map((key) => {
          const label = key === "sound" ? "Completion sound" : "Vibration";
          return (
            <div key={key} className="flex items-center justify-between mb-3 text-sm">
              {label}
              <button
                className="rounded-full border px-3"
                role="switch"
                aria-label={label}
                aria-checked={state.settings[key]}
                onClick={() =>
                  setState((s) => ({ ...s, settings: { ...s.settings, [key]: !s.settings[key] } }))
                }
              >
                {state.settings[key] ? "On" : "Off"}
              </button>
            </div>
          );
        })}
        <p className="text-sm text-muted-foreground mb-6">
          Focus mode silences completion sounds. Vibration depends on device support.
        </p>
        <h2>Daily practice</h2>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-medium">Daily Goal</p>
            <p className="text-xs text-muted-foreground mt-0.5">Target number of dhikr per day</p>
          </div>
          <span className="text-lg font-light tabular-nums text-primary">
            {state.settings.dailyGoal ?? 100}
          </span>
        </div>
        <input
          type="range"
          aria-label="Daily goal"
          min={33}
          max={1000}
          step={1}
          value={state.settings.dailyGoal ?? 100}
          onChange={(e) =>
            setState((s) => ({
              ...s,
              settings: { ...s.settings, dailyGoal: Number(e.target.value) },
            }))
          }
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>33</span>
          <span>500</span>
          <span>1000</span>
        </div>
      </section>

      <section className="my-6 space-y-6">
        <div>
          <p className="text-sm font-medium">Rotation mode</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Balanced is recommended. Random is fully uniform. Focused keeps the current pack in
            order.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {(["balanced", "random", "focused"] as const).map((mode) => (
              <button
                key={mode}
                aria-pressed={state.settings.rotationMode === mode}
                onClick={() => setRotationMode(mode)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors capitalize ${
                  state.settings.rotationMode === mode
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">Favorites only</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Rotate only through your starred adhkar
            </p>
          </div>
          <button
            aria-label="Favorites only"
            role="switch"
            aria-checked={state.settings.favoritesOnly}
            onClick={toggleFavoritesOnly}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              state.settings.favoritesOnly
                ? "border-gold/60 bg-gold/10 text-gold"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {state.settings.favoritesOnly ? "On" : "Off"}
          </button>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">Dhul Hijjah mode</p>
            <p className="text-xs text-muted-foreground mt-0.5">Optional only, never automatic</p>
          </div>
          <button
            role="switch"
            aria-label="Dhul Hijjah mode"
            aria-checked={state.settings.dhulHijjahMode}
            onClick={() =>
              setState((s) => ({
                ...s,
                currentCount: 0,
                currentDhikrId: undefined,
                settings: { ...s.settings, dhulHijjahMode: !s.settings.dhulHijjahMode },
              }))
            }
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              state.settings.dhulHijjahMode
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {state.settings.dhulHijjahMode ? "On" : "Off"}
          </button>
        </div>

        <label className="block">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Startup category
          </span>
          <select
            value={state.settings.startupCategory}
            onChange={(e) => {
              const startupCategory = e.target.value;
              setState((s) => ({
                ...s,
                activePackId: startupPackId(startupCategory),
                currentCount: 0,
                currentDhikrId: undefined,
                settings: { ...s.settings, startupCategory, startupDhikrId: undefined },
              }));
            }}
            className="mt-2 w-full rounded-xl bg-input border border-border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="balanced">Balanced Dhikr</option>
            {CATEGORY_DEFINITIONS.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Startup dhikr
          </span>
          <select
            value={state.settings.startupDhikrId ?? ""}
            onChange={(e) => {
              const startupDhikrId = e.target.value || undefined;
              setState((s) => ({
                ...s,
                currentDhikrId: startupDhikrId,
                currentCount: 0,
                settings: { ...s.settings, startupDhikrId },
              }));
            }}
            className="mt-2 w-full rounded-xl bg-input border border-border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Auto (engine picks)</option>
            {startupCategoryDhikrs.map((d) => (
              <option key={d.id + "-" + d.transliteration} value={d.id}>
                {d.transliteration}
              </option>
            ))}
          </select>
        </label>

        <details onToggle={(e) => setCategoriesOpen(e.currentTarget.open)}>
          <summary>Categories and order</summary>
          {categoriesOpen && (
            <>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Enabled categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {orderedCategories.map((category) => {
                    const active = state.settings.enabledCategories.includes(category.id);
                    return (
                      <button
                        key={category.id}
                        aria-pressed={active}
                        onClick={() => toggleCategory(category.id)}
                        className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                          active
                            ? "border-primary/50 bg-primary/10 text-foreground"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {category.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Favorite categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {orderedCategories.map((category) => {
                    const active = state.settings.favoriteCategories.includes(category.id);
                    return (
                      <button
                        key={category.id}
                        aria-pressed={active}
                        onClick={() => toggleFavorite(category.id)}
                        className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                          active
                            ? "border-gold/60 bg-gold/10 text-gold"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {category.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Reorder categories
                </p>
                <div className="space-y-1.5">
                  {orderedCategories.map((category, idx) => (
                    <div
                      key={category.id}
                      className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-3 py-2 text-xs"
                    >
                      <span className="truncate">{category.name}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => moveCategory(category.id, -1)}
                          disabled={idx === 0}
                          className="p-1 rounded-md hover:bg-accent disabled:opacity-30"
                          aria-label="Move up"
                        >
                          <ChevronUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => moveCategory(category.id, 1)}
                          disabled={idx === orderedCategories.length - 1}
                          className="p-1 rounded-md hover:bg-accent disabled:opacity-30"
                          aria-label="Move down"
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </details>
      </section>
      <Backup />
      <h2>My dhikrs</h2>
      <p className="text-sm text-muted-foreground mb-5">
        Drag or use the arrows to reorder. Edit Arabic, transliteration and target count.
      </p>
      <div className="space-y-3">
        {state.dhikrs.map((d, index) => (
          <div
            key={d.id}
            draggable
            onDragStart={() => setDragId(d.id)}
            onDragOver={(e) => {
              e.preventDefault();
              reorder(d.id);
            }}
            onDragEnd={() => setDragId(null)}
            className={`rounded-2xl bg-card border border-border p-4 transition-opacity ${
              dragId === d.id ? "opacity-50" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <Reference entry={d} />
              <GripVertical className="h-5 w-5 text-muted-foreground mt-2 cursor-grab" />
              <div className="flex-1 min-w-0 space-y-2">
                <input
                  dir="rtl"
                  lang="ar"
                  aria-label="Arabic"
                  value={d.arabic}
                  onChange={(e) => update(d.id, { arabic: e.target.value })}
                  placeholder="العربية"
                  className="w-full bg-transparent font-arabic text-2xl text-right outline-none border-b border-border/50 pb-1 focus:border-primary"
                />
                <input
                  aria-label="Transliteration"
                  value={d.transliteration}
                  onChange={(e) => update(d.id, { transliteration: e.target.value })}
                  placeholder="Transliteration"
                  className="w-full bg-transparent text-sm outline-none border-b border-border/50 pb-1 focus:border-primary"
                />
                <input
                  aria-label="Meaning"
                  value={d.meaning}
                  onChange={(e) => update(d.id, { meaning: e.target.value })}
                  placeholder="Meaning (optional)"
                  className="w-full bg-transparent text-xs text-muted-foreground outline-none border-b border-border/50 pb-1 focus:border-primary"
                />
                <div className="flex items-center justify-between pt-2">
                  <label className="text-xs text-muted-foreground uppercase tracking-wider">
                    Target
                  </label>
                  <input
                    type="number"
                    aria-label="Target"
                    min={1}
                    max={9999}
                    value={d.target}
                    onChange={(e) =>
                      update(d.id, {
                        target: Math.min(
                          9999,
                          Math.max(1, Math.trunc(Number(e.target.value)) || 1),
                        ),
                      })
                    }
                    className="w-20 bg-input rounded-lg px-3 py-1.5 text-right tabular-nums outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center">
                <button
                  disabled={!index}
                  className="disabled:opacity-40"
                  aria-label={`Move ${d.transliteration} up`}
                  onClick={() => reorder(state.dhikrs[index - 1].id, d.id)}
                >
                  <ChevronUp size={18} />
                </button>
                <button
                  disabled={index === state.dhikrs.length - 1}
                  className="disabled:opacity-40"
                  aria-label={`Move ${d.transliteration} down`}
                  onClick={() => reorder(state.dhikrs[index + 1].id, d.id)}
                >
                  <ChevronDown size={18} />
                </button>
                <button
                  onClick={() => remove(d.id)}
                  className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                  aria-label={`Remove ${d.transliteration}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={add}
        className="mt-6 w-full flex items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-4 text-sm text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
      >
        <Plus className="h-4 w-4" />
        Add dhikr
      </button>
    </main>
  );
}
