import assert from "node:assert/strict";
import test from "node:test";
import { reconcileConflict } from "../src/lib/sync-plan.ts";
test("a lost upload response cannot double counts or merge independent edits", () => {
  assert.equal(reconcileConflict("same", "same"), "current");
  assert.equal(reconcileConflict("device", "cloud"), "conflict");
});
