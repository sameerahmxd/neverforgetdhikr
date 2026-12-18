import { Reference } from "@/components/Reference";
import { Star } from "lucide-react";
import { categoryName } from "@/lib/catalogue";
import type { LibraryEntry } from "@/lib/dhikr-library";
import { evidence } from "@/lib/evidence";
interface Props {
  entries: LibraryEntry[];
  favorites: string[];
  toggle: (id: string) => void;
  start: (id: string, category?: string) => void;
}

export function Readings({ entries, favorites, toggle, start }: Props) {
  return (
    <div className="relative">
      {entries.map((d, i) => {
        const favorite = favorites.includes(d.id);
        const star = (
          <button
            aria-label={favorite ? "Remove favorite" : "Add favorite"}
            aria-pressed={favorite}
            className="text-primary"
            onClick={() => toggle(d.id)}
          >
            <Star size={19} className={favorite ? "fill-gold" : ""} />
          </button>
        );
        const category = categoryName(d.category);
        return (
          <div key={d.id} className="result" style={{ animationDelay: Math.min(i, 4) * 25 + "ms" }}>
            <>
              <div className="flex items-center justify-between text-sm text-primary">
                {category} · {evidence[d.id]?.status ?? "User Created"}
                {star}
              </div>
              <button className="block w-full text-left" onClick={() => start(d.id, d.category)}>
                <span className="font-arabic text-right text-3xl line-clamp-2" dir="rtl" lang="ar">
                  {d.arabic}
                </span>
                <span className="mt-3 font-medium line-clamp-2">{d.transliteration}</span>
                <span className="text-sm text-muted-foreground mt-1 line-clamp-2">{d.meaning}</span>
              </button>
              <div className="flex justify-between items-center mt-2 text-sm">
                <Reference label entry={d}>
                  <div className="flex items-center gap-2">
                    {star}
                    <button
                      className="start-reading flex-1"
                      onClick={() => start(d.id, d.category)}
                    >
                      Start · {d.target}
                    </button>
                  </div>
                </Reference>
                <button className="start-reading" onClick={() => start(d.id, d.category)}>
                  Start · {d.target}
                </button>
              </div>
            </>
          </div>
        );
      })}
    </div>
  );
}
