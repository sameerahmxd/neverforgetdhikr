import assert from "node:assert/strict";
import test from "node:test";
import { syncPlan } from "../src/lib/sync-plan.ts";
const base = { owner: "one", revision: "a", digest: "old" };
test("Guest and other accounts cannot inherit sync consent", () => {
  assert.equal(syncPlan("two", base, "new", "a"), "off");
  assert.equal(syncPlan("one", null, "new", null), "off");
});
test("Sync follows changes on either device and protects concurrent edits", () => {
  assert.equal(syncPlan("one", base, "old", "a"), "current");
  assert.equal(syncPlan("one", base, "new", "a"), "upload");
  assert.equal(syncPlan("one", base, "old", "b"), "download");
  assert.equal(syncPlan("one", base, "new", "b"), "conflict");
  assert.equal(syncPlan("one", base, "new", null), "removed");
});
