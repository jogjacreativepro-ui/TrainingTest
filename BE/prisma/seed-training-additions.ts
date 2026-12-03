// 100 pelatihan tambahan untuk kategori yang masih tipis (pemilik, 20 Nov 2026), sekali per versi
// (juga saat deploy). Judul dan kategorinya ada di seed-data/training-additions.ts; uraian memakai
// naskah seed yang sama dengan katalog referensi (referenceTraining, lewat createReferenceTraining).
// - Hanya MENAMBAH. Pelatihan yang sudah ada tidak disentuh.
// - Judul kembar (titleKey, aturan yang sama dengan seed-catalog-rest) dengan pelatihan aktif dilewati.
// - Kategori yang sudah dihapus atau masuk CATEGORY_FILL_SKIP dilewati, tidak dialihkan ke kategori lain.
// - Slug yang sudah dipakai pelatihan aktif dilewati.
import { getDb } from "../src/lib/db";
import { withRevalidateBatch } from "../src/lib/revalidate-map";
import { slugify } from "../src/lib/slug";
import { titleKey } from "./seed-catalog-rest";
import { CATEGORY_FILL_SKIP, createReferenceTraining } from "./seed-category-fill";
import { TRAINING_ADDITIONS, type TrainingAddition } from "./seed-data/training-additions";

export const TRAINING_ADDITIONS_KEY = "seed.trainingAdditions.version";
export const TRAINING_ADDITIONS_VERSION = "2026-11-20";
const SOURCE = "training-additions";
// Tanggal tayang pelatihan tambahan (WIB), sebelum seed ini disusun supaya tidak pernah jadi terjadwal.
const PUBLISHED_DATE = "2026-11-19T08:00:00";

const skipSlugs = new Set<string>(Object.values(CATEGORY_FILL_SKIP).flat());

export const additionSlug = (title: string) => slugify(`pelatihan ${title}`);

export type AdditionCategory = { id: string; slug: string; name: string };
export type AdditionPick = { slug: string; title: string; categoryId: string; categorySlug: string; categoryName: string };
export type AdditionPlan = {
  picks: AdditionPick[];
  skipped: { duplicate: number; noCategory: number; slugTaken: number };
};

// Rencana murni (tanpa database). categories: kategori aktif (belum dihapus).
export function planTrainingAdditions(input: {
  entries: TrainingAddition[];
  categories: AdditionCategory[];
  activeTitles: string[];
  activeSlugs: string[];
}): AdditionPlan {
  const categoryBySlug = new Map(input.categories.map((category) => [category.slug, category]));
  const usedTitles = new Set(input.activeTitles.map(titleKey));
  const usedSlugs = new Set(input.activeSlugs);
  const skipped = { duplicate: 0, noCategory: 0, slugTaken: 0 };
  const picks: AdditionPick[] = [];

  for (const entry of input.entries) {
    const title = entry.title.trim().slice(0, 200);
    const key = titleKey(title);
    if (!key || usedTitles.has(key)) {
      skipped.duplicate += 1;
      continue;
    }
    const category = skipSlugs.has(entry.categorySlug) ? undefined : categoryBySlug.get(entry.categorySlug);
    if (!category) {
      skipped.noCategory += 1;
      continue;
    }
    const slug = additionSlug(title);
    if (usedSlugs.has(slug)) {
      skipped.slugTaken += 1;
      continue;
    }
    usedTitles.add(key);
    usedSlugs.add(slug);
    picks.push({ slug, title, categoryId: category.id, categorySlug: category.slug, categoryName: category.name });
  }
  return { picks, skipped };
}

const db = getDb();

export async function loadTrainingAdditionsPlan(): Promise<AdditionPlan> {
  const [categories, active] = await Promise.all([
    db.category.findMany({ where: { deletedAt: null }, select: { id: true, slug: true, name: true } }),
    db.training.findMany({ where: { deletedAt: null }, select: { title: true, slug: true } }),
  ]);
  return planTrainingAdditions({
    entries: TRAINING_ADDITIONS,
    categories,
    activeTitles: active.map((row) => row.title),
    activeSlugs: active.map((row) => row.slug),
  });
}

export type TrainingAdditionsResult = {
  created: number;
  skipped: AdditionPlan["skipped"];
  perCategory: { slug: string; added: number }[];
  failed: string[];
};

export async function seedTrainingAdditions(): Promise<TrainingAdditionsResult | "dilewati"> {
  const done = await db.siteSetting.findUnique({ where: { key: TRAINING_ADDITIONS_KEY }, select: { value: true } });
  if (done?.value === TRAINING_ADDITIONS_VERSION) return "dilewati";
  const owner = await db.user.findFirstOrThrow({ orderBy: { createdAt: "asc" }, select: { id: true } });
  const plan = await loadTrainingAdditionsPlan();
  const failed: string[] = [];
  const added = new Map<string, number>();

  await withRevalidateBatch(async () => {
    for (const pick of plan.picks) {
      try {
        await createReferenceTraining({
          post: { id: 0, slug: pick.slug, title: pick.title, categoryIds: [], date: PUBLISHED_DATE },
          slug: pick.slug,
          categoryId: pick.categoryId,
          categoryName: pick.categoryName,
          ownerId: owner.id,
          source: SOURCE,
        });
        added.set(pick.categorySlug, (added.get(pick.categorySlug) ?? 0) + 1);
      } catch (error) {
        failed.push(`${pick.slug} (${error instanceof Error ? error.message : String(error)})`);
      }
    }
  });

  await db.siteSetting.upsert({
    where: { key: TRAINING_ADDITIONS_KEY },
    create: { key: TRAINING_ADDITIONS_KEY, value: TRAINING_ADDITIONS_VERSION },
    update: { value: TRAINING_ADDITIONS_VERSION },
  });
  const perCategory = [...added].map(([slug, count]) => ({ slug, added: count })).sort((a, b) => a.slug.localeCompare(b.slug));
  return { created: plan.picks.length - failed.length, skipped: plan.skipped, perCategory, failed };
}

// Ringkasan untuk log seed dan skrip.
export function describeTrainingAdditions(result: TrainingAdditionsResult | "dilewati" | null): string {
  if (result === "dilewati" || result === null) return "Pelatihan tambahan: dilewati (versi ini sudah dijalankan).";
  const { skipped } = result;
  return (
    `Pelatihan tambahan: ${result.created} dibuat di ${result.perCategory.length} kategori; dilewati ` +
    `${skipped.duplicate} judul kembar, ${skipped.noCategory} tanpa kategori, ${skipped.slugTaken} slug terpakai` +
    (result.failed.length > 0 ? `; gagal: ${result.failed.join("; ")}.` : ".")
  );
}
