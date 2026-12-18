import { DHIKR_DATABASE, getCategoryById } from "./dhikr-library.ts";
import { DUAS, DUA_CATEGORIES } from "./duas.ts";
import { readings } from "./readings.ts";
import { evidence, type Evidence } from "./evidence.ts";
import { searchKey } from "./search.ts";
import type { Dhikr } from "./dhikr-store";

export type TextEntry = Omit<Dhikr, "target"> & { target?: number };
export const prayers = [...DUAS, ...readings];
export const catalogue: Dhikr[] = [
  ...DHIKR_DATABASE,
  ...prayers.map(({ id, arabic, meaning, transliteration, category }) => ({
    id,
    arabic,
    meaning,
    transliteration,
    category,
    target: 1,
  })),
];
export function categoryName(category = "") {
  return (
    getCategoryById(category)?.name ??
    DUA_CATEGORIES.find((d) => d.id === category)?.name ??
    category
  );
}
export function sameText(a: TextEntry, b: TextEntry) {
  return (
    a.arabic === b.arabic && a.meaning === b.meaning && a.transliteration === b.transliteration
  );
}
export function reference(d: TextEntry): Evidence {
  const original = originals.get(d.id);
  if (original && sameText(original, d)) return evidence[d.id];
  if (/^name-\d+$/.test(d.id))
    return {
      status: "Awaiting review",
      links: [],
      note: "Traditional enumeration. Individual evidence, order and gloss require review.",
    };
  const fallback = catalogue.find((x) => sameText(x, d));
  if (fallback) return evidence[fallback.id];
  return { status: "User Created", links: [] };
}
export function citation(ref: Evidence) {
  return ref.links.map((l) => l.source + " " + l.number).join(" · ") || ref.status;
}
// Topic labels aid discovery only. Never infer a practice or count from a tag.
const topics: Record<string, string[]> = {
  "tasbeeh-subhanallah": ["Tasbeeh"],
  "tasbeeh-alhamdulillah": ["Tahmeed"],
  "tasbeeh-allahu-akbar": ["Takbeer"],
  "tasbeeh-la-ilaha-illallah": ["Tahleel"],
  "stress-ya-hayyu": ["Anxiety and stress"],
  "stress-inna-lillah": ["Sadness and grief"],
  "stress-allahumma-rahmataka": ["Hope and mercy"],
  "study-rabbi-zidni-ilma": ["Knowledge and studies"],
  "study-allahumma-ilman-nafia": ["Beneficial knowledge", "Provision"],
  "tawbah-allahumma-innaka-afuww": ["Ramadan", "Laylatul Qadr"],
  "tawakkul-bismillah-tawakkaltu": ["Leaving home"],
  "dhul-hijjah-talbiya": ["Hajj and Umrah"],
  "dua-protection-anxiety": [
    "Debt and financial hardship",
    "Anxiety and stress",
    "Sadness and grief",
  ],
  "reading-muslim-2191a-0": ["Visiting the sick"],
  "reading-q21-89-0": ["Loneliness"],
  "reading-q28-24-0": ["Rizq"],
};
const originals = new Map(catalogue.map((d) => [d.id, d]));
export function indexReading(entry: Dhikr) {
  const ref = reference(entry);
  const categories = [categoryName(entry.category), ...(topics[entry.id] ?? [])];
  if (ref.status === "Quran" && searchKey(entry.arabic).startsWith("ربنا"))
    categories.push("Rabbana duas");
  if (
    ref.status === "Quran" &&
    ref.links.some((l) =>
      [
        "7:23",
        "21:87",
        "14:40",
        "14:41",
        "21:83",
        "21:89",
        "26:83",
        "28:24",
        "37:100",
        "20:25-26",
      ].includes(l.number),
    )
  )
    categories.push("Duas of the prophets");
  const source = ref.links.map((l) => l.source);
  const fields = [
    entry.arabic,
    entry.meaning,
    entry.transliteration,
    ...categories,
    ref.status,
    ref.note ?? "",
    ref.occasion ?? "",
    ...ref.links.flatMap((l) => [l.source + " " + l.number, l.url, l.grade ?? ""]),
  ].map(searchKey);
  return { entry, categories, source, status: ref.status, occasion: ref.occasion ?? "", fields };
}
export const index = catalogue.map(indexReading);
