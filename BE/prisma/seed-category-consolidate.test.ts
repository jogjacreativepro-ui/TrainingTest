import { describe, expect, it } from "vitest";
import {
  CATEGORY_CONSOLIDATION,
  CATEGORY_CONSOLIDATION_UNTOUCHED,
  consolidationMerges,
} from "./seed-data/category-consolidation";

const merges = consolidationMerges();
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe("peta gabung kategori kecil", () => {
  it("setiap sumber hanya punya satu tujuan", () => {
    const sources = merges.map(({ from }) => from);
    expect(sources.filter((slug, index) => sources.indexOf(slug) !== index)).toEqual([]);
  });

  it("tujuan tidak pernah sekaligus jadi sumber (tidak ada rantai atau siklus)", () => {
    const sources = new Set(merges.map(({ from }) => from));
    expect(Object.keys(CATEGORY_CONSOLIDATION).filter((slug) => sources.has(slug))).toEqual([]);
  });

  it("kategori drone, pemetaan, survey, mapping tidak disentuh", () => {
    const touched = new Set(merges.flatMap(({ from, to }) => [from, to]));
    expect(CATEGORY_CONSOLIDATION_UNTOUCHED.filter((slug) => touched.has(slug))).toEqual([]);
  });

  it("semua slug berformat slug kategori", () => {
    const slugs = merges.flatMap(({ from, to }) => [from, to]);
    expect(slugs.filter((slug) => !SLUG.test(slug))).toEqual([]);
  });

  it("daftar pasangan mengikuti urutan peta", () => {
    expect(consolidationMerges({ a: ["b", "c"], d: ["e"] })).toEqual([
      { from: "b", to: "a" },
      { from: "c", to: "a" },
      { from: "e", to: "d" },
    ]);
  });
});
