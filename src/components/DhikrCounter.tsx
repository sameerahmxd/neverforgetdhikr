import { Reference } from "@/components/Reference";
import { isTap, holdDelay } from "@/lib/gestures";
import { memo, useLayoutEffect, useRef, useEffect, useState } from "react";

import { Undo2, ChevronDown, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { type Dhikr, vibrate } from "@/lib/dhikr-store";
interface Props {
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

const beadCount = 48;
// Stable elements let React skip every bead except those crossing the progress boundary.
const beads = Array.from({ length: beadCount }, (_, i) => {
  const angle = ((-78 + (336 * i) / (beadCount - 1)) * Math.PI) / 180;
  const cx = (120 + 104 * Math.cos(angle)).toFixed(2);
  const cy = (120 + 104 * Math.sin(angle)).toFixed(2);
  return ["counter-bead", "counter-bead lit"].map((className) => (
    <circle key={i} cx={cx} cy={cy} r="2.1" className={className} />
  ));
});

const Dial = memo(function Dial({ lit }: { lit: number }) {
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true" className="dial">
      {beads.map((pair, i) => pair[i < lit ? 1 : 0])}
      <circle cx="120" cy="16" r="3.8" />
    </svg>
  );
});

type Frame = Pick<Props, "dhikr" | "count">;

function Face({ dhikr, count }: Frame) {
  const digits = String(count).length;
  return (
    <>
      <Dial lit={Math.floor(Math.min(count / dhikr.target, 1) * beadCount)} />
      <span className="round" aria-live="polite" aria-atomic="true">
        <span
          className="digit"
          aria-hidden="true"
          style={{
            fontSize:
              dhikr.arabic.length > 150 || digits > 4
                ? Math.min(16.67, 115 / digits) + "cqi"
                : undefined,
          }}
        >
          {count}
        </span>
        <span className="dial-label" aria-hidden="true">
          {dhikr.transliteration.trim().split(/\s+/, 1)[0] || "Dhikr"}
        </span>
        <span className="target">
          {count} of {dhikr.target}
        </span>
      </span>
    </>
  );
}

const Words = memo(function Words({ dhikr, goldMode }: Pick<Props, "dhikr" | "goldMode">) {
  const length = dhikr.arabic.replace(/\p{M}/gu, "").length;
  return (
    <>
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
    </>
  );
});

function motionAllowed() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function pop(element: Element | null | undefined, scale: number, duration: number) {
  if (!element?.animate) return;
  element.getAnimations().forEach((animation) => animation.cancel());
  element.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(" + scale + ")", offset: 0.4 },
      { transform: "scale(1)" },
    ],
    { duration, easing: "ease-out" },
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
  // Reset and undo must show the new value immediately, even mid-swipe.
  function finishTransition() {
    setLeaving(null);
    reading.current?.getAnimations?.().forEach((a) => a.cancel());
    for (const node of [
      face.current,
      face.current?.querySelector(".round"),
      face.current?.querySelector(".digit"),
    ]) {
      node?.getAnimations?.().forEach((a) => a.cancel());
    }
  }
  function resetRound() {
    finishTransition();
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
    if (motionAllowed()) {
      pop(face.current?.querySelector(".round"), completed ? 1.06 : 0.94, completed ? 900 : 250);
      pop(face.current?.querySelector(".digit"), 1.18, 220);
    }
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
  const face = useRef<HTMLSpanElement>(null);
  const previous = useRef({ dhikr, count });
  const [leaving, setLeaving] = useState<Frame | null>(null);
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = { dhikr, count };
    if (old.dhikr.id === dhikr.id) return;
    if (reading.current) reading.current.scrollTop = 0;
    if (!skipDirection || !motionAllowed()) {
      setLeaving(null);
      return;
    }
    setLeaving(old);
    const offset = skipDirection === "left" ? 32 : -32;
    for (const el of [reading.current, face.current]) {
      if (!el?.animate) continue;
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { opacity: 0, transform: "translateX(" + offset + "px) scale(.96)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 340, delay: 80, fill: "backwards", easing: "cubic-bezier(.22,1,.36,1)" },
      );
    }
  }, [dhikr, count, skipDirection]);
  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setLeaving(null), 260);
    return () => clearTimeout(timer);
  }, [leaving]);
  return (
    <div
      className="practice"
      data-swipe={skipDirection}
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
      <div className="reading">
        {leaving && (
          <div key={leaving.dhikr.id} aria-hidden="true" className="verse leaving">
            <Words dhikr={leaving.dhikr} goldMode={goldMode} />
          </div>
        )}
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
          className="verse"
          ref={reading}
          data-more={more}
          aria-live="polite"
          tabIndex={0}
          role="region"
          aria-label="Remembrance"
        >
          <Words dhikr={dhikr} goldMode={goldMode} />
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
        onClick={tap}
      >
        <span className="sr-only">Count {dhikr.transliteration}. Hold to reset.</span>
        {leaving && (
          <span key={leaving.dhikr.id} aria-hidden="true" className="face leaving">
            <Face {...leaving} />
          </span>
        )}
        <span className="face" ref={face}>
          <Face dhikr={dhikr} count={count} />
        </span>
        {!focus && (
          <span className="tap" aria-hidden="true">
            {feedback}
          </span>
        )}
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
              finishTransition();
              onUndo?.();
            }}
          >
            <Undo2 size={15} />
            Undo
          </button>
          <Reference entry={dhikr} />
          <button className="reset" onClick={resetRound} aria-label="Reset current count">
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
