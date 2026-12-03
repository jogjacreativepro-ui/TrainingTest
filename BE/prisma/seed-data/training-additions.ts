// 100 judul pelatihan tambahan (pemilik, 20 Nov 2026), disusun sendiri (bukan dari situs referensi).
// Hanya untuk kategori yang sudah tampil di publik tetapi isinya masih tipis (<= 14 pelatihan aktif
// saat disusun): isi <= 8 dapat 3 judul, 10-12 dapat 2, 13-14 dapat 1. Kategori di CATEGORY_FILL_SKIP
// tidak dipakai. Setiap judul ditulis untuk topik kategorinya, jadi kategori ditetapkan di sini, bukan
// ditebak dari kata di judul.
export type TrainingAddition = { title: string; categorySlug: string };

const group = (categorySlug: string, titles: string[]): TrainingAddition[] =>
  titles.map((title) => ({ title, categorySlug }));

export const TRAINING_ADDITIONS: TrainingAddition[] = [
  // Isi <= 8: tiga judul.
  ...group("water-jet", [
    "Operasi dan Keselamatan Kerja Hydrojetting Tekanan Tinggi",
    "Pembersihan Heat Exchanger dan Tangki dengan Water Jet",
    "Perawatan Pompa dan Nozzle Sistem Water Jet",
  ]),
  ...group("nuklir", [
    "Proteksi Radiasi dan Keselamatan Nuklir untuk Pekerja Industri",
    "Pengenalan Teknologi Reaktor Modular Kecil (SMR)",
    "Pengelolaan Limbah Radioaktif dan Dekomisioning Fasilitas Nuklir",
  ]),
  ...group("emotional-intelligence", [
    "Emotional Intelligence for Leaders",
    "Kecerdasan Emosional dalam Pelayanan Pelanggan",
    "Membangun Ketangguhan Mental dan Kecerdasan Emosional di Tempat Kerja",
  ]),
  ...group("kepabeanan", [
    "Klasifikasi Tarif HS Code dan Penetapan Nilai Pabean",
    "Fasilitas Kawasan Berikat dan Gudang Berikat",
    "Penyusunan Dokumen PIB dan PEB melalui CEISA",
  ]),
  ...group("metering", [
    "Kalibrasi dan Verifikasi kWh Meter",
    "Advanced Metering Infrastructure (AMI) dan Smart Meter",
    "Gas Metering dan Perhitungan Volume Gas Bumi",
  ]),
  ...group("perpustakaan", [
    "Katalogisasi dan Klasifikasi Koleksi Perpustakaan dengan DDC",
    "Pengembangan Perpustakaan Digital dan Repositori Institusi",
    "Layanan Referensi dan Literasi Informasi di Perpustakaan",
  ]),
  ...group("hutan", [
    "Inventarisasi Hutan dan Penghitungan Potensi Tegakan",
    "Pengendalian Kebakaran Hutan dan Lahan",
    "Perhutanan Sosial dan Pemberdayaan Masyarakat Sekitar Hutan",
  ]),
  ...group("pasar-modal", [
    "Analisis Fundamental Saham untuk Investor Institusi",
    "Penawaran Umum Perdana (IPO) dan Kewajiban Emiten",
    "Manajemen Portofolio Reksa Dana",
  ]),
  ...group("hidrogeologi", [
    "Pemodelan Aliran Air Tanah dengan MODFLOW",
    "Uji Pemompaan Sumur (Pumping Test) dan Analisis Akuifer",
    "Dewatering Tambang dan Pengendalian Air Tanah",
  ]),
  ...group("housekeeping", [
    "Standar Kebersihan Kamar dan Area Publik Hotel",
    "Manajemen Linen dan Laundry",
    "Cleaning Service Profesional untuk Gedung Perkantoran",
  ]),

  // Isi 10-12: dua judul (e-commerce tiga, karena kategori utamanya baru lima pelatihan).
  ...group("anger", [
    "Mengelola Amarah dalam Situasi Kerja Bertekanan",
    "Teknik De-eskalasi Konflik untuk Petugas Garis Depan",
  ]),
  ...group("behavioral", [
    "Behavioral Economics untuk Pengambilan Keputusan Bisnis",
    "Pemetaan Gaya Perilaku Karyawan dengan DISC",
  ]),
  ...group("coating", [
    "Inspeksi Coating Berdasarkan Standar NACE dan SSPC",
    "Persiapan Permukaan dan Aplikasi Cat Industri: Sandblasting dan Painting",
  ]),
  ...group("digital-forensic", [
    "Akuisisi dan Analisis Bukti Digital pada Perangkat Seluler",
    "Penanganan Insiden Siber dan Forensik Jaringan",
  ]),
  ...group("e-commerce", [
    "Strategi Berjualan di Marketplace untuk UMKM",
    "Manajemen Operasional Toko Online dan Fulfillment",
    "Manajemen Iklan Berbayar untuk Toko Online",
  ]),
  ...group("treasury", [
    "Manajemen Risiko Nilai Tukar dan Hedging untuk Treasury Korporasi",
    "Pengelolaan Likuiditas dan Penempatan Dana Jangka Pendek",
  ]),
  ...group("chemist", [
    "Analisis Instrumen dengan Spektrofotometer UV-Vis dan AAS",
    "Good Laboratory Practice (GLP) untuk Analis Kimia",
  ]),
  ...group("circle", [
    "Fasilitator Gugus Kendali Mutu dan Presentasi Hasil Improvement",
    "Kaizen dan Suggestion System untuk Tim Produksi",
  ]),
  ...group("complaint", [
    "Menangani Keluhan Pelanggan melalui Media Sosial",
    "Service Recovery: Mengubah Keluhan Menjadi Loyalitas",
  ]),
  ...group("compliance", [
    "Compliance Risk Assessment dan Program Kepatuhan Perusahaan",
    "Sistem Manajemen Anti Penyuapan ISO 37001",
  ]),
  ...group("container", [
    "Manajemen Depo Peti Kemas dan Container Yard",
    "Stuffing, Lashing, dan Pengamanan Muatan Kontainer",
  ]),
  ...group("content-creation", [
    "Produksi Video Pendek untuk Media Sosial Perusahaan",
    "Copywriting dan Storytelling untuk Konten Digital",
  ]),
  ...group("dangerous-goods", [
    "Pengiriman Barang Berbahaya melalui Udara Sesuai IATA DGR",
    "Lembar Data Keselamatan (SDS) dan Pelabelan Bahan Kimia GHS",
  ]),
  ...group("defensive", [
    "Defensive Driving untuk Pengemudi Bus dan Truk",
    "Teknik Pengamanan Diri untuk Petugas Keamanan",
  ]),
  ...group("drone", [
    "Inspeksi Aset Industri Menggunakan Drone",
    "Pengolahan Data Fotogrametri Hasil Akuisisi Drone",
  ]),
  ...group("ethic", [
    "Etika Profesi dan Integritas Aparatur Sipil Negara",
    "Pengelolaan Benturan Kepentingan di Perusahaan",
  ]),
  ...group("insurance", [
    "Dasar-Dasar Asuransi Umum dan Manajemen Klaim",
    "Asuransi Proyek Konstruksi: Contractor's All Risk dan Erection All Risk",
  ]),
  ...group("scheduling", [
    "Penjadwalan Shift Kerja dan Manajemen Tenaga Kerja",
    "Critical Path Method (CPM) dan PERT untuk Penjadwalan Proyek",
  ]),
  ...group("cash-management", [
    "Rekonsiliasi Bank dan Pengendalian Kas Harian",
    "Proyeksi Arus Kas 13 Minggu untuk Perusahaan",
  ]),
  ...group("clearance", [
    "Pengurusan Dokumen Clearance Kapal di Pelabuhan",
    "Jalur Prioritas dan Authorized Economic Operator (AEO)",
  ]),
  ...group("collector", [
    "Teknik Komunikasi Penagihan melalui Telepon (Desk Collection)",
    "Aspek Hukum Penagihan dan Eksekusi Jaminan Fidusia",
  ]),
  ...group("correspondence", [
    "Menulis Surat Dinas Sesuai Tata Naskah Dinas",
    "Penulisan Email Bisnis yang Efektif dan Profesional",
  ]),
  ...group("corrosion", [
    "Analisis Kegagalan Material Akibat Korosi",
    "Corrosion Inhibitor dan Pengendalian Korosi pada Sistem Air Pendingin",
  ]),
  ...group("inovasi", [
    "Design Thinking untuk Pengembangan Layanan",
    "Manajemen Ide dan Program Inovasi Karyawan",
  ]),
  ...group("konsolidasi", [
    "Eliminasi Transaksi Antarperusahaan dalam Laporan Konsolidasi",
    "PSAK 22 Kombinasi Bisnis dan Goodwill",
  ]),
  ...group("modeling", [
    "Pemodelan Valuasi Perusahaan dengan Metode DCF",
    "Pemodelan Proyeksi Keuangan Proyek Infrastruktur",
  ]),
  ...group("pembayaran", [
    "Sistem Pembayaran Digital dan QRIS untuk Bisnis",
    "Pengendalian Internal Proses Hutang Usaha dan Pembayaran Vendor",
  ]),
  ...group("pemetaan", [
    "Sistem Informasi Geografis (SIG) dengan QGIS",
    "Pengukuran Kadastral dan Pemetaan Batas Bidang Tanah",
  ]),
  ...group("spare-part-management", [
    "Penentuan Stok Minimum dan Reorder Point Suku Cadang",
    "Kodifikasi dan Katalogisasi Material MRO",
  ]),

  // Isi 13-14: satu judul.
  ...group("center", ["Manajemen Kinerja dan KPI Contact Center"]),
  ...group("distribusi", ["Optimasi Rute Pengiriman dan Distribusi Barang"]),
  ...group("driving", ["Eco Driving dan Efisiensi Bahan Bakar Armada"]),
  ...group("estimation", ["Estimasi Biaya Proyek Konstruksi dengan Metode Parametrik"]),
  ...group("food", ["Higiene dan Sanitasi Pengolahan Makanan"]),
  ...group("survey", ["Survei Topografi dengan Total Station dan GNSS"]),
  ...group("switchgear", ["Operasi dan Pemeliharaan Gas Insulated Switchgear (GIS)"]),
  ...group("cyber-security", ["Security Awareness dan Pencegahan Phishing untuk Karyawan"]),
  ...group("kearsipan", ["Penyusunan Jadwal Retensi dan Penyusutan Arsip"]),
  ...group("kepatuhan", ["Fungsi Kepatuhan pada Lembaga Keuangan Nonbank"]),
  ...group("web", ["Optimasi Kecepatan dan Keamanan Website WordPress"]),
];
