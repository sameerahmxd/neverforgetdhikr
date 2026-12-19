export const holdDelay = 700;
export function isTap(dx: number, dy: number, elapsed: number) {
  return elapsed < holdDelay && Math.hypot(dx, dy) <= 10;
}

// A deliberate short flick can change readings. Slow drags need more travel.
export function isSwipe(dx: number, dy: number, elapsed: number) {
  const distance = Math.abs(dx);
  return (
    distance > Math.abs(dy) * 1.25 &&
    (distance >= 48 || (distance >= 28 && elapsed > 0 && distance / elapsed >= 0.45))
  );
}
