import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dhikr, vibrate } from "@/lib/dhikr-store";

interface Props {
  dhikr: Dhikr;
  count: number;
  goldMode: boolean;
  onTap: () => void;
  totalDhikrs?: number;
}

export function DhikrCounter({ dhikr, count, goldMode, onTap, totalDhikrs = 0 }: Props) {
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

  // Detect completion: count reset to 0 after being > 0 means target was hit.
  useEffect(() => {
    const prev = prevCountRef.current;
    if (prev > 0 && count === 0) {
      // Stronger, distinct completion vibration pattern.
      vibrate([40, 50, 80, 50, 40]);
      // Play a subtle completion chime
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

  const handleTap = () => {
    // Soft tap vibration on every tap.
    vibrate(12);
    setPop(true);
    setTimeout(() => setPop(false), 250);
    onTap();
  };


  // Auto-size Arabic and transliteration based on content length to avoid clipping.
  const arabicLen = dhikr.arabic.length;
  const arabicSizeClass =
    arabicLen <= 18
      ? "text-5xl sm:text-6xl leading-snug"
      : arabicLen <= 36
        ? "text-4xl sm:text-5xl leading-snug"
        : arabicLen <= 70
          ? "text-3xl sm:text-4xl leading-relaxed"
          : arabicLen <= 120
            ? "text-2xl sm:text-3xl leading-loose"
            : "text-xl sm:text-2xl leading-loose";
  const translitLen = dhikr.transliteration.length;
  const translitSizeClass =
    translitLen <= 30 ? "text-lg" : translitLen <= 60 ? "text-base" : "text-sm";

  return (
    <div
      key={keyId}
      onClick={handleTap}
      role="button"
      aria-label={`Tap to count ${dhikr.transliteration}`}
      className="relative flex flex-1 flex-col items-center justify-center w-full px-6 cursor-pointer select-none animate-fade-slide-up"
    >
      {/* Dhikr text */}
      <div className="flex flex-col items-center text-center mb-10 w-full max-w-[34rem]">
        <p
          className={`font-arabic ${arabicSizeClass} mb-4 break-words whitespace-pre-wrap ${
            goldMode ? "text-gold animate-shimmer-gold" : "text-foreground"
          }`}
          dir="rtl"
          style={{ wordSpacing: "0.05em" }}
        >
          {dhikr.arabic}
        </p>
        <p className={`${translitSizeClass} tracking-wide text-foreground/90 break-words`}>
          {dhikr.transliteration}
        </p>
        <p className="text-xs text-muted-foreground mt-1 break-words">{dhikr.meaning}</p>
      </div>

      {/* Tap circle */}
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
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke="var(--border)"
            strokeWidth="2"
          />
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
            style={{
              background: `radial-gradient(circle, ${ringColor} 0%, transparent 65%)`,
            }}
          />
        )}
        <div
          className={`absolute inset-6 rounded-full flex flex-col items-center justify-center ${
            goldMode ? "bg-gradient-gold/10 shadow-gold-glow" : "bg-gradient-primary/10 shadow-glow"
          } border border-border/40 backdrop-blur-sm ${pop ? "animate-tap-pop" : ""} ${burst ? "animate-complete-glow" : ""}`}

          style={{
            background: goldMode
              ? "radial-gradient(circle, oklch(0.82 0.13 85 / 0.15), transparent 70%)"
              : "radial-gradient(circle, oklch(0.72 0.13 158 / 0.15), transparent 70%)",
          }}
        >
          <span
            key={numKey}
            className={`text-7xl font-extralight tabular-nums animate-count-pop ${
              goldMode ? "text-gold" : "text-foreground"
            }`}
          >
            {count}
          </span>
          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">
            of {dhikr.target}
          </span>
        </div>
      </div>

      <p className="mt-12 text-xs text-muted-foreground/70 uppercase tracking-[0.3em]">
        Tap anywhere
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
