// Peta penggabungan kategori kecil ke kategori induk (pemilik, 23 Nov 2026): tiap kategori yang tampil
// di publik idealnya berisi minimal 100 judul. Kunci = slug tujuan (tetap tampil), nilai = slug sumber
// yang digabung ke tujuan lewat mergeCategory (tautan pindah, redirect 301, menu diarahkan ulang,
// sumber ke Sampah).
//
// Sengaja tidak disentuh (keputusan pemilik): drone, pemetaan, survey, mapping (tema utama situs);
// law dan agrobisnis tetap tampil walau di bawah 100 setelah digabung.
//
// Slug yang tidak ada di database (mis. hanya ada di production) dilewati tanpa galat; beberapa sumber
// memang hanya ada di production (handling, harga, hse, teknik-lingkungan-hse, hospitality, humas,
// property).
export const CATEGORY_CONSOLIDATION: Readonly<Record<string, readonly string[]>> = {
  management: [
    "development", "corporate", "control", "strategic", "effective", "smart", "program", "pengelolaan",
    "center", "circle", "risk-management", "risiko", "alignment", "decision-making", "problem-solving",
    "inovasi", "slider", "uncategorized",
  ],
  business: ["enterpreneur", "international", "feasibility"],
  administrative: ["secretary", "office", "sop", "kearsipan", "correspondence", "perpustakaan", "general-affair"],
  audit: ["assurance", "fraud", "kepatuhan", "compliance", "iso"],
  accounting: [
    "statement", "laporan", "konsolidasi", "transaksi", "cost", "budgeting", "cash-management", "pembayaran",
    "pajak", "perpajakan", "tax",
  ],
  "human-resource": [
    "employee", "compensation", "competency", "ketenagakerjaan", "kinerja", "balanced-scorecard", "scorecard",
    "education", "counseling",
  ],
  company: ["perusahaan", "csr", "community"],
  communication: ["public-speaking", "conflict", "opinion"],
  maintenance: ["reliability", "troubleshooting", "spare-part-management", "corrosion", "coating", "water-jet"],
  finance: ["keuangan", "capital", "investment", "investasi", "pasar-modal", "gold", "treasury"],
  electrical: ["teknik-elektro", "switchgear", "metering", "generatior"],
  leadership: [
    "kepemimpinan", "supervisor", "coaching", "motivation", "motivasional", "emotional-intelligence",
    "intelligence", "anger", "behavioral", "ethic",
  ],
  "information-technology": [
    "programming", "database", "web", "cyber-security", "digital-forensic", "sistem-informasi", "informasi",
    "digital", "excel",
  ],
  banking: ["credit", "collection", "collector", "syariah", "insurance"],
  "healthy-safety-environtmental": [
    "k3", "safety", "lingkungan", "environment", "carbon-trading", "dangerous-goods", "hse", "teknik-lingkungan-hse",
  ],
  "operation-management": ["operasi", "housekeeping", "scheduling"],
  manufacture: [
    "teknik-kimia", "chemist", "laboratorium", "industri-semen-dan-pupuk", "production", "produksi", "quality-control",
  ],
  "teknik-mekanikal": ["cad", "drafting", "enginering"],
  energy: ["perusahaan-pembangkitan-listrik", "nuklir", "migas", "oil-and-gas", "industri-migas"],
  marketing: ["sales", "digital-marketing", "e-commerce", "harga"],
  keamanan: ["perlindungan"],
  "customer-services": ["customer", "complaint", "hospitality"],
  data: ["modeling"],
  kesehatan: ["rumah-sakit"],
  proyek: ["project-management", "estimation"],
  "teknik-sipil": ["building", "gedung", "arsitektur", "properties", "property"],
  "teknik-instrumental": ["mekatronika"],
  pertambangan: ["pertambangan-batubara", "batu-bara", "mineral", "mining", "geology", "hidrogeologi"],
  transportasi: ["driving", "defensive", "cargo", "container", "handling"],
  "supply-chain": ["procurement", "purchasing", "vendor", "distribusi", "import", "kepabeanan", "clearance"],
  "public-relation": ["media", "content-creation", "event", "design", "photography", "humas"],
  law: ["contract", "hukum", "pemerintah"],
  agrobisnis: ["akuakultur", "pembuatan-pakan-ikan", "pelatihan-pembuatan-pakan", "hutan", "food", "natural-resources"],
};

// Kategori yang tidak boleh ikut digabung (keputusan pemilik): dijaga test.
export const CATEGORY_CONSOLIDATION_UNTOUCHED = ["drone", "pemetaan", "survey", "mapping"] as const;

export type ConsolidationMerge = { from: string; to: string };

// Peta sebagai daftar pasangan sumber -> tujuan, urut sesuai peta.
export function consolidationMerges(
  map: Readonly<Record<string, readonly string[]>> = CATEGORY_CONSOLIDATION,
): ConsolidationMerge[] {
  return Object.entries(map).flatMap(([to, sources]) => sources.map((from) => ({ from, to })));
}
