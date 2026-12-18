import assert from "node:assert/strict";
import test from "node:test";
import { searchKey } from "../src/lib/search.ts";
import { DHIKR_DATABASE } from "../src/lib/dhikr-library.ts";
import { defaultState, recordCount } from "../src/lib/dhikr-store.ts";
import { exportBackup, importBackup } from "../src/lib/persistence.ts";

test("Arabic marks and common transliteration variants match without changing the source", () => {
  assert.equal(searchKey("سُبْحَانَ ٱللَّٰهِ"), searchKey("سبحان الله"));
  assert.equal(searchKey("Subḥānallāhi"), searchKey("Subhan Allahi"));
  assert.equal(searchKey("Freedom from need"), "freedomfromneed");
});
test("new adhkar retain their references and session targets", () => {
  const added = DHIKR_DATABASE.filter((d) => d.muslim);
  assert.deepEqual(
    added.map((d) => [d.muslim, d.target]),
    [
      ["2726a", 3],
      ["2696", 1],
      ["2721a", 1],
      ["2725a", 1],
      ["2720", 1],
    ],
  );
  for (const entry of added) {
    assert.equal(DHIKR_DATABASE.filter((d) => d.id === entry.id).length, 1);
    assert.ok(entry.meaning && entry.transliteration && entry.arabic);
  }
});
test("1000 rapid counts, including rotations, persist with appearance and bookmarks", () => {
  let state = defaultState();
  state.settings = {
    ...state.settings,
    ambient: false,
    theme: "charcoal",
    duaBookmarks: ["saved"],
  };
  for (let i = 0; i < 1000; i++) state = recordCount(state).after;
  const restored = importBackup(exportBackup(state));
  assert.equal(
    Object.values(restored.todayCounts).reduce((a, b) => a + b, 0),
    1000,
  );
  assert.deepEqual(restored.settings, state.settings);
});
