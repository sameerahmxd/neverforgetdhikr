import { MotionConfig, AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 380, damping: 34, mass: 0.85 }}
    >
      <div className="relative">
        <AnimatePresence mode="popLayout">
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
            const shared = reduce ? undefined : "arabic-" + d.id;
            const category = getCategoryById(d.category ?? "")?.name;
            return (
              <motion.div
                key={d.id}
                layout={reduce ? false : "position"}
                className="result"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: reduce ? 0 : 0.24,
                    ease: "easeOut",
                    delay: reduce ? 0 : Math.min(i, 4) * 0.025,
                  },
                }}
                exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.14 } }}
              >
                <Dialog>
                  <div className="flex items-center justify-between text-sm text-primary">
                    {category}
                    {star}
                  </div>
                  <DialogTrigger asChild>
                    <button className="block w-full text-left">
                      <motion.span
                        layoutId={shared}
                        transition={{ type: "spring", stiffness: 330, damping: 32 }}
                        className="font-arabic text-right text-3xl line-clamp-2"
                        dir="rtl"
                        lang="ar"
                      >
                        {d.arabic}
                      </motion.span>
                      <span className="mt-3 font-medium line-clamp-2">{d.transliteration}</span>
                      <span className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {d.meaning}
                      </span>
                      <span className="text-primary mt-3 inline-flex gap-1 items-center text-sm">
                        Details <ArrowUpRight size={14} />
                      </span>
                    </button>
                  </DialogTrigger>
                  <div className="flex justify-between items-center mt-2 text-sm">
                    <span className="text-muted-foreground">Target {d.target}</span>
                    <button className="start-reading" onClick={() => start(d.id, d.category)}>
                      Start
                    </button>
                  </div>
                  <DialogContent className="detail max-sm:translate-y-0">
                    <DialogTitle>{category}</DialogTitle>
                    <motion.p
                      layoutId={shared}
                      transition={{ type: "spring", stiffness: 330, damping: 32 }}
                      lang="ar"
                      dir="rtl"
                      className="font-arabic text-center text-3xl leading-loose"
                    >
                      {d.arabic}
                    </motion.p>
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
                      <button
                        className="start-reading flex-1"
                        onClick={() => start(d.id, d.category)}
                      >
                        Start · {d.target}
                      </button>
                    </div>
                  </DialogContent>
                </Dialog>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
