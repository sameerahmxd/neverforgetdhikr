export const holdDelay = 700;
export function isTap(dx: number, dy: number, elapsed: number) {
  return elapsed < holdDelay && Math.hypot(dx, dy) <= 10;
}
