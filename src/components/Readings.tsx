import { Star, ArrowUpRight } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { getCategoryById, type LibraryEntry } from "@/lib/dhikr-library";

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
        const category = getCategoryById(d.category ?? "")?.name;
        return (
          <div key={d.id} className="result" style={{ animationDelay: Math.min(i, 4) * 25 + "ms" }}>
            <Dialog>
              <div className="flex items-center justify-between text-sm text-primary">
                {category}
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
                <DialogTrigger className="text-primary inline-flex gap-1 items-center min-h-11">
                  Details <ArrowUpRight size={14} />
                </DialogTrigger>
                <button className="start-reading" onClick={() => start(d.id, d.category)}>
                  Start · {d.target}
                </button>
              </div>
              <DialogContent className="detail max-sm:translate-y-0">
                <DialogTitle>{category}</DialogTitle>
                <p lang="ar" dir="rtl" className="font-arabic text-center text-3xl leading-loose">
                  {d.arabic}
                </p>
                <p className="text-base leading-relaxed">{d.transliteration}</p>
                <DialogDescription className="text-base leading-relaxed">
                  {d.meaning}
                </DialogDescription>
                {d.muslim && (
                  <div className="text-sm leading-loose">
                    <a
                      href={"https://sunnah.com/muslim:" + d.muslim}
                      target="_blank"
                      rel="noreferrer"
                      className="underline text-primary underline-offset-4"
                    >
                      Sahih Muslim {d.muslim}
                    </a>
                    <p>
                      {d.muslim === "2726a"
                        ? "Recited three times in the morning."
                        : "This narration gives no fixed repetition count."}
                    </p>
                  </div>
                )}
                <div className="flex items-center justify-between gap-2">
                  {star}
                  <button className="start-reading flex-1" onClick={() => start(d.id, d.category)}>
                    Start · {d.target}
                  </button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );
      })}
    </div>
  );
}
