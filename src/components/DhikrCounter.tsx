import { useEffect, useRef, useState } from "react";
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

  // Capture the entrance animation for this dhikr instance: a directional slide when the
  // session skipped, otherwise the calm fade-and-rise. Held in state so the class is fixed
  // for the lifetime of the mounted card, even after the skip flag is cleared upstream.
  useEffect(() => {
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

  const progress = Math.min(count / dhikr.target, 1);
  const ringColor = goldMode ? "var(--gold)" : "var(--primary)";
  const isLong = dhikr.arabic.length > 150;
  const showFade = dhikr.arabic.length > 100;
  const beadCount = 48;
  const litBeads = Math.floor(progress * beadCount);
  const shortLabel = dhikr.transliteration.trim().split(/\s+/)[0] || "Dhikr";

  const handleTap = () => {
    vibrate(12);
    setPop(true);
    setTimeout(() => setPop(false), 250);
    onTap();
  };

  return (
    <div
      key={keyId}
      onClick={handleTap}
      role="button"
      aria-label={`Tap to count ${dhikr.transliteration}`}
      className={cn(
        "relative flex flex-1 flex-col items-center justify-center w-full px-6 cursor-pointer select-none",
        transitionClass,
      )}
    >
      <div className="flex flex-col items-center text-center mb-8 w-full max-w-[36rem]">
        <div
          className="overflow-y-auto max-h-[38vh] px-2 w-full scrollbar-thin scrollbar-thumb-border/40 scrollbar-track-transparent"
          dir="rtl"
          onClick={(e) => e.stopPropagation()}
        >
          {dhikr.arabic.length > 100 ? (
            <div className="space-y-3 py-2">
              {splitArabicIntoLines(dhikr.arabic).map((line, i) => (
                <p
                  key={i}
                  className={cn(
                    "font-arabic text-center break-words",
                    arabicFontSize(dhikr.arabic),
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
                arabicFontSize(dhikr.arabic),
                goldMode ? "text-gold animate-shimmer-gold" : "text-foreground",
              )}
              style={{ wordSpacing: "0.05em", lineHeight: 2.3 }}
            >
              {dhikr.arabic}
            </p>
          )}
        </div>
        {showFade && (
          <div className="pointer-events-none h-6 -mt-6 relative z-10 w-full bg-gradient-to-t from-background/80 to-transparent" />
        )}

        <div
          className="overflow-y-auto max-h-[12vh] w-full mt-3 scrollbar-thin scrollbar-thumb-border/40 scrollbar-track-transparent"
          onClick={(e) => e.stopPropagation()}
        >
          <p
            className={cn(
              "text-center text-foreground/90 tracking-wide break-words",
              translitFontSize(dhikr.transliteration),
            )}
          >
            {dhikr.transliteration}
          </p>
        </div>
        <p className="text-xs text-muted-foreground mt-1 break-words">{dhikr.meaning}</p>
      </div>

      <div className="relative flex items-center justify-center w-72 max-w-full aspect-square shrink-0">
        <div className="pointer-events-none absolute -inset-8 rounded-full counter-vignette" />
        <div
          ref={progressRef}
          className="absolute inset-0 rounded-full animate-pulse-ring"
          style={{
            background: `radial-gradient(circle, ${ringColor} 0%, transparent 70%)`,
            opacity: 0.3,
          }}
        />
        <svg className="relative w-full h-full overflow-visible" viewBox="0 0 240 240" aria-hidden="true">
          {Array.from({ length: beadCount }, (_, i) => {
            const angle = (-78 + (336 * i) / (beadCount - 1)) * Math.PI / 180;
            const lit = i < litBeads;
            return (
              <circle
                key={i}
                cx={120 + 104 * Math.cos(angle)}
                cy={120 + 104 * Math.sin(angle)}
                r={lit ? 2.8 : 2.1}
                className={cn("counter-bead", lit && "counter-bead-lit")}
              />
            );
          })}
          <circle cx="120" cy="16" r="3.8" className="counter-bead counter-bead-marker" />
        </svg>
        {burst && (
          <div
            className="pointer-events-none absolute inset-0 rounded-full animate-complete-burst"
            style={{ background: `radial-gradient(circle, ${ringColor} 0%, transparent 65%)` }}
          />
        )}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={cn(
            "absolute inset-8 rounded-full flex flex-col items-center justify-center",
            pop && "animate-tap-pop",
            burst && "animate-complete-glow",
          )}
        >
          <span
            key={numKey}
            className={cn(
              "font-counter font-normal leading-none tabular-nums animate-count-pop text-foreground",
              isLong || String(count).length > 4 ? "text-5xl" : "text-8xl",
            )}
          >
            {count}
          </span>
          <span className="mt-3 max-w-full truncate text-[10px] uppercase tracking-[0.2em] text-gold">
            {shortLabel}
          </span>
          <span className="text-[10px] text-muted-foreground mt-2 uppercase tracking-widest">
            {count} of {dhikr.target}
          </span>
        </div>
      </div>

      <p className="mt-10 text-xs text-muted-foreground/70 uppercase tracking-[0.3em]">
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
  );
}
