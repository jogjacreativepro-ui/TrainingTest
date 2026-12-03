// Penggabungan kategori kecil ke kategori induk (pemilik, 23 Nov 2026), sekali per versi (juga saat
// deploy). Peta di seed-data/category-consolidation.ts. Tiap pasangan memakai mergeCategory, sama
// seperti tombol "Gabungkan" di admin: tautan pelatihan pindah ke tujuan tanpa duplikat (kategori utama
// ikut pindah), redirect 301 dari URL lama, item menu diarahkan ulang, AuditLog atas nama admin pertama,
// sumber ke Sampah. Pelatihan tidak ada yang dihapus.
// - Atas permintaan pemilik, kategori yang pernah diubah admin TETAP digabung (beda dengan seed perapian
//   21 Okt).
// - Pasangan yang sumber atau tujuannya tidak aktif (tidak ada di database ini / sudah di Sampah)
//   dilewati dan dicatat.
import { Prisma } from "../src/generated/prisma/client";
import { getDb } from "../src/lib/db";
import { withRevalidateBatch } from "../src/lib/revalidate-map";
import { mergeCategory } from "../src/services/category-merge";
import { consolidationMerges } from "./seed-data/category-consolidation";

export const CATEGORY_CONSOLIDATION_KEY = "seed.categoryConsolidation.version";
export const CATEGORY_CONSOLIDATION_VERSION = "2026-11-23-min-100";

export type CategoryConsolidationResult = {
  merged: number;
  movedLinks: number;
  missing: string[];
};

const db = getDb();

async function activeCategoryIds(slugs: readonly string[]): Promise<Map<string, string>> {
  const rows = await db.category.findMany({
    where: { slug: { in: [...slugs] }, deletedAt: null },
    select: { id: true, slug: true },
  });
  return new Map(rows.map((row) => [row.slug, row.id]));
}

export async function seedCategoryConsolidation(): Promise<CategoryConsolidationResult | "dilewati"> {
  const done = await db.siteSetting.findUnique({ where: { key: CATEGORY_CONSOLIDATION_KEY }, select: { value: true } });
  if (done?.value === CATEGORY_CONSOLIDATION_VERSION) return "dilewati";
  const owner = await db.user.findFirstOrThrow({ orderBy: { createdAt: "asc" }, select: { id: true } });
  const merges = consolidationMerges();
  const ids = await activeCategoryIds([...new Set(merges.flatMap(({ from, to }) => [from, to]))]);
  const result: CategoryConsolidationResult = { merged: 0, movedLinks: 0, missing: [] };

  await withRevalidateBatch(async () => {
    for (const { from, to } of merges) {
      const sourceId = ids.get(from);
      const targetId = ids.get(to);
      if (!sourceId || !targetId) {
        // Sumber yang tidak ada wajar (beda isi dev/production); tujuan yang tidak ada perlu dicek.
        if (!targetId) result.missing.push(`${from} -> ${to} (tujuan tidak aktif)`);
        continue;
      }
      const { movedTrainings } = await mergeCategory(sourceId, { targetId }, owner.id);
      result.merged += 1;
      result.movedLinks += movedTrainings;
    }
  });

  await db.siteSetting.upsert({
    where: { key: CATEGORY_CONSOLIDATION_KEY },
    create: { key: CATEGORY_CONSOLIDATION_KEY, value: CATEGORY_CONSOLIDATION_VERSION },
    update: { value: CATEGORY_CONSOLIDATION_VERSION },
  });
  return result;
}

export type ConsolidationPreviewRow = { slug: string; before: number; after: number };

// Pratinjau tanpa menulis: jumlah pelatihan tayang (aturan publik yang sama dengan publicTrainingWhere)
// per kategori aktif sebelum dan sesudah penggabungan. Kategori sumber tidak muncul di hasil.
export async function previewCategoryConsolidation(now = new Date()): Promise<ConsolidationPreviewRow[]> {
  const merges = consolidationMerges();
  const pairs = merges.length > 0
    ? Prisma.join(merges.map(({ from, to }) => Prisma.sql`(${from}, ${to})`))
    : Prisma.sql`(NULL, NULL)`;
  const rows = await db.$queryRaw<{ slug: string; before: bigint; after: bigint }[]>`
    WITH map(src, tgt) AS (VALUES ${pairs}),
    cat AS (SELECT "id", "slug" FROM "Category" WHERE "deletedAt" IS NULL),
    -- Tujuan hanya berlaku kalau kategorinya aktif; kalau tidak, sumber tetap di tempat.
    eff AS (
      SELECT c."id", c."slug" AS own, COALESCE(t."slug", c."slug") AS slug
      FROM cat c LEFT JOIN map m ON m.src = c."slug" LEFT JOIN cat t ON t."slug" = m.tgt
    ),
    pub AS (
      SELECT tc."categoryId", tc."trainingId" FROM "TrainingCategory" tc
      JOIN "Training" t ON t."id" = tc."trainingId"
      WHERE t."deletedAt" IS NULL AND t."status" = 'PUBLISHED' AND t."publishedAt" <= ${now}
    )
    SELECT e.slug,
      COUNT(DISTINCT p."trainingId") FILTER (WHERE e.own = e.slug) AS before,
      COUNT(DISTINCT p."trainingId") AS after
    FROM eff e JOIN pub p ON p."categoryId" = e."id"
    GROUP BY e.slug
    ORDER BY after DESC, e.slug`;
  return rows.map((row) => ({ slug: row.slug, before: Number(row.before), after: Number(row.after) }));
}

export function describeCategoryConsolidation(result: CategoryConsolidationResult | "dilewati" | null): string {
  if (result === null) return "Gabung kategori kecil: tidak dijalankan.";
  if (result === "dilewati") return `Gabung kategori kecil: sudah versi ${CATEGORY_CONSOLIDATION_VERSION}, dilewati.`;
  const missing = result.missing.length > 0 ? `; dilewati: ${result.missing.join("; ")}` : "";
  return `Gabung kategori kecil: ${result.merged} kategori digabung (${result.movedLinks} tautan pindah)${missing}.`;
}
