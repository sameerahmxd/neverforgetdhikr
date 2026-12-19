import { test } from "node:test";
import assert from "node:assert/strict";
import { isTap, isSwipe } from "../src/lib/gestures.ts";
test("deliberate drags and short flicks switch without counting", () => {
  for (const sign of [-1, 1]) {
    for (const [dx, dy, time] of [
      [30, 4, 56],
      [55, 15, 450],
      [120, 10, 300],
    ]) {
      assert.equal(isSwipe(sign * dx, dy, time), true);
      assert.equal(isTap(sign * dx, dy, time), false);
    }
  }
});
test("small, vertical, diagonal and hesitant gestures do not switch", () => {
  for (const args of [
    [8, 3, 12],
    [18, 0, 20],
    [40, 0, 430],
    [100, 110, 120],
    [40, 39, 30],
  ]) {
    assert.equal(isSwipe(...args), false);
  }
});
