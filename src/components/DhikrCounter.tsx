import { useRef, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft, ChevronRight, RotateCcw, BookOpen } from "lucide-react";
import { type Dhikr, vibrate } from "@/lib/dhikr-store";
interface Props {
  packName: string;
  focus: boolean;
  onSwitch: (direction: number) => void;
  dhikr: Dhikr;
  count: number;
  goldMode: boolean;
  skipDirection?: "left" | "right" | null;
  onTap: () => void;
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
      {Array.from({ length: 120 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 3} 150 150)`}
          d={i % 5 === 0 ? "M150 10v8" : "M150 12v4"}
          stroke="currentColor"
          strokeWidth={i % 5 === 0 ? 1.6 : 1}
          opacity={i / 120 < progress ? 1 : i % 5 === 0 ? 0.75 : 0.32}
        />
      ))}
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
  onReset,
  totalDhikrs = 0,
  packName,
  focus,
  onSwitch,
}: Props) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const origin = useRef({ x: 0, y: 0 });
  const suppress = useRef(false);
  const [reset, setReset] = useState(false);
  const cancel = () => clearTimeout(timer.current);
  useEffect(() => cancel, [dhikr.id]);
  useEffect(() => {
    if (!reset) return;
    const id = setTimeout(() => setReset(false), 1200);
    return () => clearTimeout(id);
  }, [reset]);
  function resetRound() {
    cancel();
    vibrate([40, 30, 40]);
    setReset(true);
    onReset?.();
  }
  function start(e: React.PointerEvent) {
    cancel();
    suppress.current = !e.isPrimary || e.button !== 0;
    if (suppress.current) return;
    origin.current = { x: e.clientX, y: e.clientY };
    timer.current = setTimeout(() => {
      suppress.current = true;
      resetRound();
    }, 700);
  }
  function tap() {
    if (count + 1 >= dhikr.target) {
      vibrate([40, 50, 80, 50, 40]);
      if (!focus) chime();
    } else vibrate(12);
    setReset(false);
    onTap();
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
        onPointerDown={start}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onPointerMove={(e) => {
          if (
            e.buttons &&
            Math.hypot(e.clientX - origin.current.x, e.clientY - origin.current.y) > 10
          ) {
            cancel();
            suppress.current = true;
          }
        }}
        onClick={(e) => {
          if (!e.detail || !suppress.current) tap();
        }}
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
        {!focus && <span className="tap">Tap to count</span>}
      </button>
      {!focus && (
        <button
          className="reset"
          onClick={resetRound}
          aria-label={reset ? "Count reset" : "Reset current count"}
        >
          <RotateCcw size={14} />
          {reset ? "Count reset" : "Reset"}
        </button>
      )}
    </div>
  );
}
