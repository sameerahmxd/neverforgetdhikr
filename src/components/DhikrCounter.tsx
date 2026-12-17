import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dhikr, vibrate } from "@/lib/dhikr-store";
import { cn } from "@/lib/utils";

interface Props {
  dhikr: Dhikr;
  count: number;
  goldMode: boolean;
  skipDirection?: "left" | "right" | null;
  onTap: () => void;
  totalDhikrs?: number;
  onReset?: () => void;
}

function arabicFontSize(text: string): string {
  const len = text.length;
  if (len < 40) return "text-5xl";
  if (len < 100) return "text-4xl";
  if (len < 200) return "text-3xl";
  if (len < 400) return "text-2xl";
  return "text-xl";
}

function translitFontSize(text: string): string {
  const len = text.length;
  if (len < 40) return "text-base";
  if (len < 100) return "text-sm";
  return "text-xs";
}

function splitArabicIntoLines(text: string): string[] {
  const parts = text.split(/(?<=[۝۩])/).map((s) => s.trim()).filter(Boolean);
  return parts.length > 1 ? parts : [text];
}

const BEAD_COUNT = 48;

export function DhikrCounter({
  dhikr,
  count,
  goldMode,
  skipDirection = null,
  onTap,
  totalDhikrs = 0,
  onReset,
}: Props) {
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showResetHint, setShowResetHint] = useState(false);
  const longPressFiredRef = useRef(false);

  const handlePointerDown = () => {
    longPressFiredRef.current = false;
    longPressTimer.current = setTimeout(() => {
      longPressFiredRef.current = true;
      vibrate([40, 30, 40]);
      setShowResetHint(true);
      setTimeout(() => setShowResetHint(false), 1200);
      onReset?.();
    }, 700);
  };

  const handlePointerUp = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };
  const [numKey, setNumKey] = useState(0);
  useEffect(() => {
    setNumKey((k) => k + 1);
  }, [count]);
  const [pop, setPop] = useState(false);
  const [burst, setBurst] = useState(false);
  const [keyId, setKeyId] = useState(dhikr.id);
  const [transitionClass, setTransitionClass] = useState("animate-fade-slide-up");
  const progressRef = useRef<HTMLDivElement>(null);
  const prevCountRef = useRef(count);

  // Snapshot of the dhikr that is sliding away during a skip, so it can render as a
  // static "ghost" card exiting while the new card enters — a two-sided carousel feel.
  const [outgoing, setOutgoing] = useState<{
    dhikr: Dhikr;
    count: number;
    direction: "left" | "right";
    key: string;
    hintsHeight: number;
  } | null>(null);
  const prevDhikrRef = useRef(dhikr);
  const lastCountRef = useRef(count);
  const hintsRef = useRef<HTMLDivElement>(null);
  const lastHintsHeightRef = useRef(0);

  // Capture the entrance animation for this dhikr instance: a directional slide when the
  // session skipped, otherwise the calm fade-and-rise. Held in state so the class is fixed
  // for the lifetime of the mounted card, even after the skip flag is cleared upstream.
  useLayoutEffect(() => {
    setKeyId(dhikr.id + "-" + Date.now());
    setTransitionClass(
      skipDirection === "left"
        ? "animate-slide-in-left"
        : skipDirection === "right"
          ? "animate-slide-in-right"
          : "animate-fade-slide-up",
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dhikr.id]);

  // When the dhikr changes because of a skip, freeze the previous card (with its last
  // count) into `outgoing` so it can animate out on top of the incoming card.
  // Declared before the lastCountRef update effect so the previous count is still
  // available here (effects run in declaration order within the same commit).
  useLayoutEffect(() => {
    if (dhikr.id !== prevDhikrRef.current.id) {
      if (skipDirection) {
        setOutgoing({
          dhikr: prevDhikrRef.current,
          count: lastCountRef.current,
          direction: skipDirection,
          key: prevDhikrRef.current.id + "-out-" + Date.now(),
          hintsHeight: lastHintsHeightRef.current,
        });
      } else {
        setOutgoing(null);
      }
      prevDhikrRef.current = dhikr;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dhikr.id]);

  // Keep cleanup tied to the snapshot, not incoming props: another count or
  // direction update must not cancel the timer and leave an invisible ghost.
  useEffect(() => {
    if (!outgoing) return;
    const t = setTimeout(() => setOutgoing(null), 280);
    return () => clearTimeout(t);
  }, [outgoing]);

  useLayoutEffect(() => {
    lastCountRef.current = count;
    lastHintsHeightRef.current = hintsRef.current?.offsetHeight ?? 0;
  });

  useEffect(() => {
    const prev = prevCountRef.current;
    if (prev > 0 && count === 0) {
      vibrate([40, 50, 80, 50, 40]);
      try {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new Ctx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(528, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.9);
        osc.onended = () => ctx.close();
      } catch { /* ignore */ }
      setBurst(true);
      const t = setTimeout(() => setBurst(false), 900);
      return () => clearTimeout(t);
    }
    prevCountRef.current = count;
  }, [count]);

  const ringColor = goldMode ? "var(--gold)" : "var(--primary)";

  const handleTap = () => {
    vibrate(12);
    setPop(true);
    setTimeout(() => setPop(false), 250);
    onTap();
  };

  // Renders the Arabic/transliteration/meaning block plus the bead ring for a dhikr.
  // The live card is interactive (tap, long-press, pop/burst); the outgoing ghost card
  // is a static, non-interactive snapshot frozen at its last count.
  const renderCardContent = (d: Dhikr, displayCount: number, interactive: boolean) => {
    const isLong = d.arabic.length > 150;
    const showFade = d.arabic.length > 100;
    const progress = Math.min(displayCount / d.target, 1);
    const litBeads = Math.floor(progress * BEAD_COUNT);
    const shortLabel = d.transliteration.trim().split(/\s+/)[0] || "Dhikr";

    return (
      <>
        <div className="flex flex-col items-center text-center mb-8 w-full max-w-[36rem]">
          <div
            className="overflow-y-auto max-h-[38vh] px-2 w-full scrollbar-thin scrollbar-thumb-border/40 scrollbar-track-transparent"
            dir="rtl"
            onClick={interactive ? (e) => e.stopPropagation() : undefined}
          >
            {d.arabic.length > 100 ? (
              <div className="space-y-3 py-2">
                {splitArabicIntoLines(d.arabic).map((line, i) => (
                  <p
                    key={i}
                    className={cn(
                      "font-arabic text-center break-words",
                      arabicFontSize(d.arabic),
                      goldMode ? "text-gold animate-shimmer-gold" : "text-foreground",
                    )}
                    style={{ wordSpacing: "0.05em", lineHeight: 2.3 }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            ) : (
              <p
                className={cn(
                  "font-arabic text-center break-words py-2",
                  arabicFontSize(d.arabic),
                  goldMode ? "text-gold animate-shimmer-gold" : "text-foreground",
                )}
                style={{ wordSpacing: "0.05em", lineHeight: 2.3 }}
              >
                {d.arabic}
              </p>
            )}
          </div>
          {showFade && (
            <div className="pointer-events-none h-6 -mt-6 relative z-10 w-full bg-gradient-to-t from-background/80 to-transparent" />
          )}

          <div
            className="overflow-y-auto max-h-[12vh] w-full mt-3 scrollbar-thin scrollbar-thumb-border/40 scrollbar-track-transparent"
            onClick={interactive ? (e) => e.stopPropagation() : undefined}
          >
            <p
              className={cn(
                "text-center text-foreground/90 tracking-wide break-words",
                translitFontSize(d.transliteration),
              )}
            >
              {d.transliteration}
            </p>
          </div>
          <p className="text-xs text-muted-foreground mt-1 break-words">{d.meaning}</p>
        </div>

        <div className="relative flex items-center justify-center w-72 max-w-full aspect-square shrink-0">
          <div className="pointer-events-none absolute -inset-8 rounded-full counter-vignette" />
          <div
            ref={interactive ? progressRef : undefined}
            className={cn("absolute inset-0 rounded-full", interactive && "animate-pulse-ring")}
            style={{
              background: `radial-gradient(circle, ${ringColor} 0%, transparent 70%)`,
              opacity: 0.3,
            }}
          />
          <svg className="relative w-full h-full overflow-visible" viewBox="0 0 240 240" aria-hidden="true">
            {Array.from({ length: BEAD_COUNT }, (_, i) => {
              const angle = (-78 + (336 * i) / (BEAD_COUNT - 1)) * Math.PI / 180;
              const lit = i < litBeads;
              // Rounded so SSR and client render identical strings (avoids hydration mismatch).
              const bx = Number((120 + 104 * Math.cos(angle)).toFixed(2));
              const by = Number((120 + 104 * Math.sin(angle)).toFixed(2));
              return (
                <circle
                  key={i}
                  cx={bx}
                  cy={by}
                  r={lit ? 2.8 : 2.1}
                  className={cn("counter-bead", lit && "counter-bead-lit")}
                />
              );
            })}
            <circle cx="120" cy="16" r="3.8" className="counter-bead counter-bead-marker" />
          </svg>
          {interactive && burst && (
            <div
              className="pointer-events-none absolute inset-0 rounded-full animate-complete-burst"
              style={{ background: `radial-gradient(circle, ${ringColor} 0%, transparent 65%)` }}
            />
          )}
          <div
            onPointerDown={interactive ? handlePointerDown : undefined}
            onPointerUp={interactive ? handlePointerUp : undefined}
            onPointerLeave={interactive ? handlePointerUp : undefined}
            onPointerCancel={interactive ? handlePointerUp : undefined}
            className={cn(
              "absolute inset-8 rounded-full flex flex-col items-center justify-center",
              interactive && pop && "animate-tap-pop",
              interactive && burst && "animate-complete-glow",
            )}
          >
            <span
              key={interactive ? numKey : undefined}
              className={cn(
                "font-counter font-normal leading-none tabular-nums text-foreground",
                interactive && "animate-count-pop",
                isLong || String(displayCount).length > 4 ? "text-5xl" : "text-8xl",
              )}
            >
              {displayCount}
            </span>
            <span className="mt-3 max-w-full truncate text-[10px] uppercase tracking-[0.2em] text-gold">
              {shortLabel}
            </span>
            <span className="text-[10px] text-muted-foreground mt-2 uppercase tracking-widest">
              {displayCount} of {d.target}
            </span>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="relative flex flex-1 flex-col w-full">
      <div
        key={keyId}
        data-testid="dhikr-live-card"
        onClick={handleTap}
        role="button"
        aria-label={`Tap to count ${dhikr.transliteration}`}
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center w-full px-6 cursor-pointer select-none",
          transitionClass,
        )}
      >
        {renderCardContent(dhikr, count, true)}

        <div ref={hintsRef} className="flex shrink-0 flex-col items-center pt-10">
          <p className="text-xs text-muted-foreground/70 uppercase tracking-[0.3em]">
            Tap anywhere
          </p>
          <p
            className={cn(
              "tracking-widest mt-1 transition-opacity duration-300",
              showResetHint
                ? "text-[10px] text-muted-foreground/60 opacity-100"
                : "text-[9px] text-muted-foreground/30 opacity-70",
            )}
          >
            {showResetHint ? "Reset ✓" : "Hold to reset"}
          </p>
          {totalDhikrs > 1 && (
            <div className="text-muted-foreground/30 text-[10px] tracking-wider flex items-center gap-1 mt-1">
              <ChevronLeft className="h-3 w-3" />
              swipe to switch
              <ChevronRight className="h-3 w-3" />
            </div>
          )}
        </div>
      </div>

      {outgoing && (
        <div
          key={outgoing.key}
          data-testid="dhikr-outgoing-card"
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 select-none",
            outgoing.direction === "left" ? "animate-slide-out-left" : "animate-slide-out-right",
          )}
        >
          {renderCardContent(outgoing.dhikr, outgoing.count, false)}
          <div className="shrink-0" style={{ height: outgoing.hintsHeight }} />
        </div>
      )}
    </div>
  );
}
