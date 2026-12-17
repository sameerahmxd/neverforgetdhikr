import test from "node:test";
import assert from "node:assert/strict";
import {
  dayKey,
  rollDay,
  defaultState,
  updateStreak,
  computeTotalLifetime,
} from "../src/lib/dhikr-store.ts";

test("local dates on opposite sides of UTC", () => {
  process.env.TZ = "Asia/Kolkata";
  assert.equal(dayKey(new Date("2026-03-08T19:00:00Z")), "2026-03-09");
  process.env.TZ = "America/Los_Angeles";
  assert.equal(dayKey(new Date("2026-03-08T05:00:00Z")), "2026-03-07");
});
test("calendar days survive DST, missed days and a return to yesterday", () => {
  process.env.TZ = "America/New_York";
  for (const date of ["2026-03-08", "2026-11-01"]) {
    const before = new Date(date + "T00:01:00");
    const next = new Date(before);
    next.setDate(next.getDate() + 1);
    const s = {
      ...updateStreak(defaultState(before), before),
      currentCount: 4,
      todayCounts: { a: 4 },
    };
    assert.equal(rollDay(s, before), s);
    const rolled = rollDay(s, next);
    assert.equal(rolled.currentCount, 0);
    assert.equal(rolled.history[date].a, 4);
    const counted = updateStreak(rolled, next);
    assert.equal(updateStreak(counted, next).streak, 2);
    const back = rollDay({ ...counted, todayCounts: { a: 1 } }, before);
    assert.equal(back.todayCounts.a, 4);
    assert.equal(computeTotalLifetime(back), 5);
    next.setDate(next.getDate() + 2);
    assert.equal(rollDay(s, next).streak, 0);
    assert.equal(updateStreak(s, next).streak, 1);
  }
});
