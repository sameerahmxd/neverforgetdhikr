import { test } from "node:test";
import assert from "node:assert/strict";
import { catalogue, index, reference } from "../src/lib/catalogue.ts";
import { evidence } from "../src/lib/evidence.ts";
import { readings } from "../src/lib/readings.ts";
import { searchKey } from "../src/lib/search.ts";

test("one evidence record per ID, direct links, no hadith grade on scripture", () => {
  assert.equal(new Set(catalogue.map((d) => d.id)).size, catalogue.length);
  assert.equal(catalogue.length, Object.keys(evidence).length);
  for (const d of catalogue) {
    const r = evidence[d.id];
    assert.ok(r && d.arabic && d.transliteration && d.meaning, d.id);
    if (["Sahih", "Hasan", "Quran"].includes(r.status)) assert.ok(r.links.length, d.id);
    for (const l of r.links) {
      if (l.source === "Quran") {
        assert.equal(l.url, "https://quran.com/" + l.number.replace(":", "/"));
        assert.equal(l.grade, undefined);
      } else {
        assert.match(l.url, /^https:\/\/sunnah\.com\/[a-z]+:\d+[a-z]?$/);
        assert.ok(l.url.endsWith(":" + l.number));
      }
    }
  }
});
test("new readings are unique and sourced", () => {
  for (const d of readings) {
    assert.equal(
      catalogue.filter((x) => searchKey(x.arabic) === searchKey(d.arabic)).length,
      1,
      d.id,
    );
    assert.ok(reference(d).links.length);
  }
});
test("user edits cannot inherit an original grade", () => {
  assert.equal(reference({ ...readings[0], meaning: "Edited" }).status, "User Created");
});
test("reference search and weak evidence", () => {
  for (const q of ["اهدنا", "ihdina", "Sahih Muslim 2726a", "Quran 17:24"])
    assert.ok(
      index.some((d) => d.fields.some((f) => f.includes(searchKey(q)))),
      q,
    );
  for (const r of Object.values(evidence))
    if (r.links.some((l) => l.grade?.startsWith("Da'if")))
      assert.equal(r.status, "Awaiting review");
});
