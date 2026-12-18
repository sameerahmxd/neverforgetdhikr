import test from "node:test";
import assert from "node:assert/strict";
import { defaultState } from "../src/lib/dhikr-store.ts";
import {
  exportBackup,
  importBackup,
  readSession,
  saveSession,
  STORAGE_KEY,
  RECOVERY_KEY,
} from "../src/lib/persistence.ts";

function disk() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}
const sample = JSON.parse(
  JSON.stringify({ ...defaultState(), todayCounts: { abc: 4 }, currentCount: 4 }),
);
test("versioned backup preserves the whole state", () => {
  assert.deepEqual(importBackup(exportBackup(sample)), sample);
});
test("reject unsupported versions, malformed fields and hostile keys", () => {
  const backup = JSON.parse(exportBackup(sample));
  for (const change of [
    { todayCounts: { abc: -1 } },
    { currentCount: 1.5 },
    { history: { "2025-02-29": {} } },
    { dhikrs: [{ ...sample.dhikrs[0], target: 0 }] },
    { settings: { ...sample.settings, sound: "no" } },
    { history: { [sample.todayKey]: {} } },
    { customPacks: [null] },
    { currentCount: 1e20 },
  ]) {
    assert.throws(() =>
      importBackup(JSON.stringify({ ...backup, state: { ...sample, ...change } })),
    );
  }
  for (const raw of [
    "{",
    "{}",
    JSON.stringify({ ...backup, version: 2 }),
    JSON.stringify(backup).replace('"abc"', '"__proto__"'),
  ])
    assert.throws(() => importBackup(raw));
});
test("legacy data gets defaults without losing progress, malformed primary falls back", () => {
  const d = disk();
  d.setItem(
    "dhikr-app-state-v1",
    JSON.stringify({ currentCount: 9, settings: { favoritesOnly: true } }),
  );
  d.setItem(STORAGE_KEY, "invalid");
  const { state, damaged } = readSession(d, defaultState());
  assert.ok(damaged);
  assert.equal(state.currentCount, 9);
  assert.ok(state.settings.favoritesOnly && state.settings.sound);
  assert.equal(d.getItem(STORAGE_KEY), "invalid");
});
test("checkpoint recovers corrupt primary, stale writers and quota failures preserve prior data", () => {
  const d = disk();
  const raw = saveSession(d, sample, null, false);
  const next = saveSession(d, { ...sample, currentCount: 5 }, raw, true);
  assert.throws(() => saveSession(d, sample, raw, true));
  assert.throws(() =>
    saveSession(
      {
        ...d,
        setItem() {
          throw Error("Quota");
        },
      },
      sample,
      next,
      false,
    ),
  );
  assert.equal(d.getItem(STORAGE_KEY), next);
  assert.equal(d.getItem(RECOVERY_KEY), raw);
  d.setItem(STORAGE_KEY, '{"todayCounts":{"abc":-1}}');
  assert.deepEqual(readSession(d, defaultState()).state, sample);
});
test("do not replace unrecognizable local data with defaults", () => {
  const d = disk();
  d.setItem(STORAGE_KEY, "{}");
  assert.throws(() => readSession(d, defaultState()));
  assert.equal(d.getItem(STORAGE_KEY), "{}");
});
test("preserve damaged bytes separately when repairing from a fallback", () => {
  const d = disk();
  d.setItem(STORAGE_KEY, "invalid");
  d.setItem(RECOVERY_KEY, JSON.stringify(sample));
  const loaded = readSession(d, defaultState());
  saveSession(d, loaded.state, loaded.primary, true, loaded.damaged);
  assert.equal(d.getItem(STORAGE_KEY + "-damaged"), "invalid");
  assert.equal(d.getItem(RECOVERY_KEY), JSON.stringify(sample));
  assert.equal(readSession(d, defaultState()).damaged, false);
});
test("repair legacy preference types without resetting valid counts", () => {
  const d = disk();
  d.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...sample,
      settings: { favoriteDhikrIds: null, enabledCategories: [], favoritesOnly: "wrong" },
    }),
  );
  const { state } = readSession(d, defaultState());
  assert.equal(state.currentCount, 4);
  assert.deepEqual(state.settings.favoriteDhikrIds, []);
  assert.equal(state.settings.favoritesOnly, false);
  assert.ok(state.settings.enabledCategories.length);
});
