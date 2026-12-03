// Gabung kategori kecil ke kategori induk (lihat prisma/seed-category-consolidate.ts). `--dry-run`: hanya
// laporan jumlah pelatihan tayang per kategori sebelum -> sesudah, tanpa menulis. Tanpa flag: sama seperti
// langkah di `prisma db seed` (sekali per versi).
import {
  describeCategoryConsolidation,
  previewCategoryConsolidation,
  seedCategoryConsolidation,
} from "../prisma/seed-category-consolidate";
import { getDb } from "../src/lib/db";

const db = getDb();
const TARGET = 100;

async function main() {
  if (!process.argv.includes("--dry-run")) {
    console.info(describeCategoryConsolidation(await seedCategoryConsolidation()));
    return;
  }
  const rows = await previewCategoryConsolidation();
  const below = rows.filter((row) => row.after < TARGET);
  console.info(`Kategori tampil sesudah digabung: ${rows.length}; di bawah ${TARGET}: ${below.length}.`);
  for (const row of rows) {
    const mark = row.after < TARGET ? "  <" : "";
    console.info(`${row.slug.padEnd(32)} ${String(row.before).padStart(5)} -> ${String(row.after).padStart(5)}${mark}`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => db.$disconnect());
