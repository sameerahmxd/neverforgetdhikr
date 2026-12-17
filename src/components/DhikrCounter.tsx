import { isTap, holdDelay } from "@/lib/gestures";
import { useRef, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Undo2, ChevronDown, ChevronLeft, ChevronRight, RotateCcw, BookOpen } from "lucide-react";
import { type Dhikr, vibrate } from "@/lib/dhikr-store";
interface Props {
  packName: string;
  focus: boolean;
  onSwitch: (direction: number) => void;
  dhikr: Dhikr;
  count: number;
  goldMode: boolean;
  skipDirection?: "left" | "right" | null;
  onTap: () => boolean;
  sound: boolean;
  vibration: boolean;
  onUndo?: () => void;
  announcement: string;
  totalDhikrs?: number;
  onReset?: () => void;
}

function chime() {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
  } catch {
    /* ignore */
  }
}

// Reuse tick elements. Only newly lit or dimmed marks change between taps.
const ticks = Array.from({ length: 120 }, (_, i) => {
  const props = {
    transform: `rotate(${i * 3} 150 150)`,
    d: i % 5 === 0 ? "M150 10v8" : "M150 12v4",
    stroke: "currentColor",
    strokeWidth: i % 5 === 0 ? 1.6 : 1,
  };
  return {
    lit: <path key={i} {...props} />,
    dim: <path key={i} {...props} opacity={i % 5 === 0 ? 0.75 : 0.32} />,
  };
});

function Dial({ progress }: { progress: number }) {
  return (
    <svg viewBox="0 0 300 300" fill="none" aria-hidden="true" className="dial">
      <circle
        cx="150"
        cy="150"
        r="128"
        fill="var(--counter-face)"
        stroke="currentColor"
        strokeOpacity=".38"
      />
      <circle cx="150" cy="150" r="146" stroke="currentColor" strokeOpacity=".24" />
      {ticks.map((tick, i) => (i / 120 < progress ? tick.lit : tick.dim))}
      <circle
        cx="150"
        cy="150"
        r="128"
        stroke="currentColor"
        strokeWidth="3"
        pathLength="100"
        strokeDasharray="100"
        strokeDashoffset={100 - progress * 100}
        transform="rotate(-90 150 150)"
        className="arc"
      />
      <path d="M150 0l6 10-6 10-6-10z" fill="currentColor" />
    </svg>
  );
}

export function DhikrCounter({
  dhikr,
  count,
  goldMode,
  skipDirection,
  onTap,
  sound,
  vibration,
  onUndo,
  announcement,
  onReset,
  totalDhikrs = 0,
  packName,
  focus,
  onSwitch,
}: Props) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const origin = useRef<{ x: number; y: number; time: number; id: number } | null>(null);
  const suppress = useRef(false);
  const [feedback, setFeedback] = useState("");
  function cancel() {
    clearTimeout(timer.current);
    if (origin.current) suppress.current = true;
    origin.current = null;
  }
  useEffect(() => {
    window.addEventListener("blur", cancel);
    document.addEventListener("visibilitychange", cancel);
    return () => {
      cancel();
      window.removeEventListener("blur", cancel);
      document.removeEventListener("visibilitychange", cancel);
    };
  }, [dhikr.id]);
  useEffect(() => {
    if (!feedback) return;
    const id = setTimeout(() => setFeedback(""), 1400);
    return () => clearTimeout(id);
  }, [feedback]);
  function resetRound() {
    cancel();
    if (vibration) vibrate([40, 30, 40]);
    setFeedback("Count reset");
    onReset?.();
  }
  function start(e: React.PointerEvent) {
    cancel();
    suppress.current = true;
    if (!e.isPrimary || e.button !== 0) return;
    origin.current = { x: e.clientX, y: e.clientY, time: e.timeStamp, id: e.pointerId };
    if (e.target instanceof Element && e.target.closest(".counter")) {
      timer.current = setTimeout(resetRound, holdDelay);
    }
  }
  function track(e: React.PointerEvent) {
    const point = origin.current;
    if (!point) return;
    if (
      point.id !== e.pointerId ||
      !isTap(e.clientX - point.x, e.clientY - point.y, e.timeStamp - point.time)
    ) {
      cancel();
    } else if (e.type === "pointerup") {
      clearTimeout(timer.current);
      origin.current = null;
      suppress.current = false;
    }
  }
  function tap() {
    const completed = onTap();
    setFeedback(completed ? "Round complete" : "");
    if (completed && sound && !focus) chime();
    if (vibration) {
      const n = count + 1;
      vibrate(
        completed
          ? [40, 50, 80, 50, 40]
          : n === 99
            ? [40, 50, 80, 50, 80]
            : n === 33 || n === 66
              ? [30, 40, 60]
              : 12,
      );
    }
  }
  const reading = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const region = reading.current;
    if (!region) return;
    function check() {
      if (region) setMore(region.scrollHeight - region.scrollTop > region.clientHeight + 2);
    }
    const observer = new ResizeObserver(check);
    observer.observe(region);
    for (const child of region.children) observer.observe(child);
    region.addEventListener("scroll", check);
    return () => {
      observer.disconnect();
      region.removeEventListener("scroll", check);
    };
  }, [dhikr.id]);
  const length = dhikr.arabic.length;
  return (
    <div
      className="practice"
      data-testid="dhikr-live-card"
      onPointerDownCapture={start}
      onPointerUpCapture={track}
      onPointerMoveCapture={track}
      onPointerCancel={cancel}
      onPointerLeave={cancel}
      onClickCapture={(e) => {
        if (suppress.current && e.detail > 0) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) tap();
      }}
    >
      {!focus && (
        <Link className="pack" to="/library">
          <BookOpen size={16} />
          <span className="truncate">{packName}</span>
          <ChevronDown size={15} />
        </Link>
      )}
      <div className="reading">
        {!focus && totalDhikrs > 1 && (
          <button
            className="circle-action"
            aria-label="Switch dhikr, swipe right"
            onClick={() => onSwitch(1)}
          >
            <ChevronLeft />
          </button>
        )}
        <div
          key={dhikr.id}
          className="verse"
          ref={reading}
          data-direction={skipDirection}
          aria-live="polite"
          tabIndex={0}
          role="region"
          aria-label="Remembrance"
        >
          <p
            lang="ar"
            dir="rtl"
            className="font-arabic"
            data-size={length > 150 ? "long" : length > 32 ? "medium" : "short"}
            style={{ color: goldMode ? "var(--gold)" : undefined }}
          >
            {dhikr.arabic}
          </p>
          <p className={dhikr.transliteration.length > 48 ? "translit extended" : "translit"}>
            {dhikr.transliteration}
          </p>
          <p className="meaning">{dhikr.meaning}</p>
        </div>
        {!focus && totalDhikrs > 1 && (
          <button
            className="circle-action"
            aria-label="Switch dhikr, swipe left"
            onClick={() => onSwitch(-1)}
          >
            <ChevronRight />
          </button>
        )}
        {more && (
          <button
            className="more-text"
            aria-label="Read further"
            onClick={() => {
              const region = reading.current;
              if (region) {
                region.focus({ preventScroll: true });
                region.scrollBy({
                  top: region.clientHeight * 0.7,
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "instant"
                    : "smooth",
                });
              }
            }}
          >
            <ChevronDown size={18} />
          </button>
        )}
      </div>
      <button
        className="counter"
        onContextMenu={(e) => e.preventDefault()}
        onPointerLeave={cancel}
        onKeyDown={(e) => {
          if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault();
        }}
        onClick={tap}
      >
        <span className="sr-only">Count {dhikr.transliteration}. Hold to reset.</span>
        <Dial progress={Math.min(count / dhikr.target, 1)} />
        <span id="round" aria-live="polite" aria-atomic="true">
          <span
            className="digit"
            style={count >= 1000 ? { fontSize: "23cqi" } : undefined}
            key={count}
          >
            {count}
          </span>
          <span className="target">of {dhikr.target}</span>
        </span>
        {!focus && <span className="tap">{feedback || "Tap to count"}</span>}
      </button>
      <span role="status" className="sr-only">
        {announcement || feedback}
      </span>
      {!focus && (
        <div className="flex items-center gap-2">
          <button
            className="reset disabled:opacity-50"
            aria-keyshortcuts="Control+Z Meta+Z"
            aria-label="Undo last count"
            disabled={!onUndo}
            onClick={() => {
              setFeedback("");
              onUndo?.();
            }}
          >
            <Undo2 size={15} />
            Undo
          </button>
          <button className="reset" onClick={resetRound} aria-label="Reset current count">
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
