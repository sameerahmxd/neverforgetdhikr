import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dhikr, vibrate } from "@/lib/dhikr-store";
import { cn } from "@/lib/utils";

interface Props {
  dhikr: Dhikr;
  count: number;
  goldMode: boolean;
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

export function DhikrCounter({ dhikr, count, goldMode, onTap, totalDhikrs = 0, onReset }: Props) {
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
  const progressRef = useRef<HTMLDivElement>(null);
  const prevCountRef = useRef(count);

  useEffect(() => {
    setKeyId(dhikr.id + "-" + Date.now());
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
      className="relative flex flex-1 flex-col items-center justify-center w-full px-6 cursor-pointer select-none animate-fade-slide-up"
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

      <div className="relative flex items-center justify-center">
        <div
          ref={progressRef}
          className="absolute inset-0 rounded-full animate-pulse-ring"
          style={{
            background: `radial-gradient(circle, ${ringColor} 0%, transparent 70%)`,
            opacity: 0.3,
          }}
        />
        <svg className="w-64 h-64 -rotate-90" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="92" fill="none" stroke="var(--border)" strokeWidth="2" />
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke={ringColor}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 92}
            strokeDashoffset={2 * Math.PI * 92 * (1 - progress)}
            style={{ transition: "stroke-dashoffset 0.4s ease-out" }}
          />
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
            "absolute inset-6 rounded-full flex flex-col items-center justify-center border border-border/40 backdrop-blur-sm",
            goldMode ? "shadow-gold-glow" : "shadow-glow",
            pop && "animate-tap-pop",
            burst && "animate-complete-glow",
          )}
          style={{
            background: goldMode
              ? "radial-gradient(circle, oklch(0.82 0.13 85 / 0.15), transparent 70%)"
              : "radial-gradient(circle, oklch(0.72 0.13 158 / 0.15), transparent 70%)",
          }}
        >
          <span
            key={numKey}
            className={cn(
              "font-extralight tabular-nums animate-count-pop",
              isLong ? "text-5xl" : "text-7xl",
              goldMode ? "text-gold" : "text-foreground",
            )}
          >
            {count}
          </span>
          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">
            of {dhikr.target}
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
