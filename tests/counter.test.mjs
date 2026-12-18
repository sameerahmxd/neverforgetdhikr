import test from "node:test";
import assert from "node:assert/strict";
import { dayKey, defaultState, recordCount, undoCount, rollDay } from "../src/lib/dhikr-store.ts";
import { holdDelay, isTap } from "../src/lib/gestures.ts";
function fixture() {
  const state = defaultState();
  state.activePackId = "my-dhikrs";
  state.settings.rotationMode = "focused";
  state.currentDhikrId = state.dhikrs[0].id;
  return state;
}
test("movement, cancellation threshold and long presses are not taps", () => {
  assert.equal(isTap(3, 4, 200), true);
  for (const gesture of [
    [0, 0, holdDelay],
    [1, 1, 1200],
    [12, 0, 100],
    [0, -60, 25],
    [-80, 20, 150],
  ])
    assert.equal(isTap(...gesture), false);
});
test("one count and undo restore the first activity of the day", () => {
  const s = fixture();
  const change = recordCount(s);
  assert.equal(change.after.currentCount, 1);
  assert.equal(change.after.todayCounts[s.currentDhikrId], 1);
  assert.equal(change.after.streak, 1);
  assert.equal(undoCount(change.after, change), s);
  assert.deepEqual(s.todayCounts, {});
});
test("undo completion restores the exact session for every rotation mode", () => {
  for (const mode of ["focused", "random", "balanced"]) {
    const s = fixture();
    s.settings.rotationMode = mode;
    s.currentCount = s.dhikrs[0].target - 1;
    const change = recordCount(s);
    assert.equal(change.after.currentCount, 0);
    assert.notEqual(change.after.currentDhikrId, s.currentDhikrId);
    assert.equal(undoCount(change.after, change), s);
    const reset = { ...change.after, currentCount: 0 };
    assert.equal(undoCount(reset, change), reset);
  }
});
test("midnight rolls before counting, undo cannot erase yesterday", () => {
  const s = fixture();
  s.todayKey = dayKey(new Date(), -1);
  s.todayCounts = { abc: 12 };
  s.currentCount = 12;
  const change = recordCount(s);
  assert.equal(change.after.currentCount, 1);
  const undone = undoCount(change.after, change);
  assert.equal(undone.history[s.todayKey].abc, 12);
  assert.equal(undone.currentCount, 0);
  const later = new Date();
  later.setDate(later.getDate() + 1);
  const next = rollDay(change.after, later);
  assert.equal(undoCount(next, change), next);
});
test("empty packs never increment", () => {
  const s = fixture();
  s.dhikrs = [];
  assert.equal(recordCount(s).after, s);
});
