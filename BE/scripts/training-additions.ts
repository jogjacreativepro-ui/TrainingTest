// Pelatihan tambahan untuk kategori tipis (lihat prisma/seed-training-additions.ts). `--dry-run`: hanya
// laporan per kategori, tanpa menulis. Tanpa flag: sama seperti langkah di `prisma db seed` (sekali per versi).
import { describeTrainingAdditions, loadTrainingAdditionsPlan, seedTrainingAdditions } from "../prisma/seed-training-additions";
import { getDb } from "../src/lib/db";

const db = getDb();

async function main() {
  if (!process.argv.includes("--dry-run")) {
    console.info(describeTrainingAdditions(await seedTrainingAdditions()));
    return;
  }
  const plan = await loadTrainingAdditionsPlan();
  console.info(
    `Tambahan: ${plan.picks.length} pelatihan; dilewati ${plan.skipped.duplicate} kembar, ` +
      `${plan.skipped.noCategory} tanpa kategori, ${plan.skipped.slugTaken} slug terpakai.`,
  );
  for (const pick of plan.picks) console.info(`${pick.categorySlug.padEnd(24)} ${pick.title}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => db.$disconnect());
