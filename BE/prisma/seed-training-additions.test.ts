import { describe, expect, it } from "vitest";
import { titleKey } from "./seed-catalog-rest";
import { CATEGORY_FILL_SKIP } from "./seed-category-fill";
import { TRAINING_ADDITIONS } from "./seed-data/training-additions";
import { type AdditionCategory, additionSlug, planTrainingAdditions } from "./seed-training-additions";

const category = (slug: string): AdditionCategory => ({ id: `id-${slug}`, slug, name: slug });

describe("data pelatihan tambahan", () => {
  it("berisi 100 judul tanpa kembar dan slug yang unik", () => {
    expect(TRAINING_ADDITIONS).toHaveLength(100);
    expect(new Set(TRAINING_ADDITIONS.map((entry) => titleKey(entry.title))).size).toBe(100);
    expect(new Set(TRAINING_ADDITIONS.map((entry) => additionSlug(entry.title))).size).toBe(100);
  });

  it("tidak memakai kategori yang dilewati dan judulnya muat di batas panjang", () => {
    const skip = new Set<string>(Object.values(CATEGORY_FILL_SKIP).flat());
    for (const entry of TRAINING_ADDITIONS) {
      expect(skip.has(entry.categorySlug), entry.categorySlug).toBe(false);
      expect(entry.title.length).toBeLessThanOrEqual(200);
      expect(additionSlug(entry.title)).toMatch(/^pelatihan-[a-z0-9-]+$/);
    }
  });
});

describe("rencana pelatihan tambahan", () => {
  it("melewati judul kembar dengan pelatihan aktif, kategori hilang, dan slug terpakai", () => {
    const plan = planTrainingAdditions({
      entries: [
        { title: "Manajemen Linen dan Laundry", categorySlug: "housekeeping" },
        { title: "Kalibrasi kWh Meter", categorySlug: "metering" },
        { title: "Manajemen Portofolio Reksa Dana", categorySlug: "kategori-terhapus" },
        { title: "Etika Profesi Auditor", categorySlug: "ethic" },
        { title: "Strategi Marketplace", categorySlug: "slider" },
      ],
      categories: [category("housekeeping"), category("metering"), category("ethic"), category("slider")],
      // Beda huruf besar dan kata "Training" tetap dianggap kembar.
      activeTitles: ["TRAINING KALIBRASI KWH METER"],
      activeSlugs: [additionSlug("Etika Profesi Auditor")],
    });
    expect(plan.picks.map((pick) => pick.slug)).toEqual(["pelatihan-manajemen-linen-dan-laundry"]);
    expect(plan.picks[0]).toMatchObject({ categoryId: "id-housekeeping", categorySlug: "housekeeping" });
    expect(plan.skipped).toEqual({ duplicate: 1, noCategory: 2, slugTaken: 1 });
  });

  it("judul kembar di dalam daftar sendiri hanya dibuat sekali", () => {
    const plan = planTrainingAdditions({
      entries: [
        { title: "Manajemen Linen dan Laundry", categorySlug: "housekeeping" },
        { title: "Laundry & Manajemen Linen", categorySlug: "housekeeping" },
      ],
      categories: [category("housekeeping")],
      activeTitles: [],
      activeSlugs: [],
    });
    expect(plan.picks).toHaveLength(1);
    expect(plan.skipped.duplicate).toBe(1);
  });
});
