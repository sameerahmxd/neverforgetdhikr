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

function Dial({ progress }: { progress: number }) {
  return (
    <svg viewBox="0 0 300 300" fill="none" aria-hidden="true" className="dial">
      <circle cx="150" cy="150" r="136" stroke="currentColor" strokeOpacity=".19" strokeWidth="4" />
      <circle
        cx="150"
        cy="150"
        r="136"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        strokeDashoffset={100 - progress * 100}
        transform="rotate(-90 150 150)"
        className="arc"
      />
      <circle
        cx="150"
        className="progress-bead"
        style={{ transform: "rotate(" + progress * 360 + "deg)" }}
        cy="14"
        r="5"
        fill="currentColor"
        stroke="var(--background)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

// Only changed places roll. Retain one previous value, so rapid taps never queue.
function RollingNumber({ count }: { count: number }) {
  const [pair, setPair] = useState({ before: count, now: count });
  if (pair.now !== count) setPair({ before: pair.now, now: count });
  const prior = String(pair.before);
  return (
    <span
      className="digit"
      style={{
        fontSize: count >= 1000 ? Math.min(23, 118 / String(count).length) + "cqi" : undefined,
      }}
      aria-hidden="true"
    >
      {String(count)
        .split("")
        .map((v, i, digits) => {
          const place = digits.length - i;
          const old = prior.at(-place);
          return (
            <span className="wheel" key={place + "-" + v} data-reverse={count < pair.before}>
              {old !== v && old !== undefined && <span className="outgoing" data-value={old} />}
              <span className={old !== v ? "incoming" : undefined}>{v}</span>
            </span>
          );
        })}
    </span>
  );
}

function press(e: React.MouseEvent<HTMLButtonElement>) {
  const face = e.currentTarget;
  if (!face.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const wave = face.querySelector<HTMLElement>(".ripple");
  if (!wave) return;
  const box = face.getBoundingClientRect();
  wave.style.left = (e.detail ? e.clientX - box.left : box.width / 2) + "px";
  wave.style.top = (e.detail ? e.clientY - box.top : box.height / 2) + "px";
  // Reuse the wave surface, independent of the number and progress animations.
  for (const animation of wave.getAnimations()) animation.cancel();
  wave.animate(
    [
      { transform: "scale(.02)", opacity: 0 },
      { opacity: 0.32, offset: 0.17 },
      { transform: "scale(1)", opacity: 0 },
    ],
    { duration: 440, easing: "cubic-bezier(.17,.63,.32,1)" },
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
  const length = dhikr.arabic.replace(/\p{M}/gu, "").length;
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
          data-more={more}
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
            data-size={length > 42 ? "long" : length > 15 ? "medium" : "short"}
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
        data-completed={feedback === "Round complete"}
        onContextMenu={(e) => e.preventDefault()}
        onPointerLeave={cancel}
        onKeyDown={(e) => {
          if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault();
        }}
        onClick={(e) => {
          tap();
          press(e);
        }}
      >
        <span className="sr-only">Count {dhikr.transliteration}. Hold to reset.</span>
        <span className="ripple" aria-hidden="true" />
        <Dial progress={Math.min(count / dhikr.target, 1)} />
        <span id="round" aria-live="polite" aria-atomic="true">
          <RollingNumber count={count} />
          <span className="target">
            <span className="sr-only">{count} </span>of {dhikr.target}
          </span>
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
