/**
 * Data Dampak Klien & Studi Kasus Terverifikasi PT Ruang Gemilang Kreatif.
 * Seluruh metrik dan ringkasan sebelum–sesudah disinkronkan langsung dari
 * `src/data/portfolio.js`, `src/data/services.js`, dan `src/data/workflow.js`.
 */

export const impactHighlights = [
  {
    id: "fresh-bite-sales",
    number: "01",
    value: "87",
    unit: "Paket Terjual",
    label: "100% Habis Terjual — Fresh Bite",
    detail:
      "Tercatat saat aktivasi event wisuda UNNES dengan omzet Rp767.000 dan margin ~25%.",
    sourceTag: "Proyek Nyata",
    href: "/portofolio/fresh-bite",
    accent: "#66CC69",
    textOnAccent: "#231F20",
  },
  {
    id: "damar-catering-posters",
    number: "02",
    value: "4 Poster",
    unit: "Materi Menu",
    label: "Promosi Terkurasi — Damar Catering",
    detail:
      "Dua varian menu unggulan (Sambal Balado & Salted Egg) dalam dua eksplorasi tata letak.",
    sourceTag: "Proyek Nyata",
    href: "/portofolio/damar-catering",
    accent: "#E5E56E",
    textOnAccent: "#231F20",
  },
  {
    id: "curated-services",
    number: "03",
    value: "9",
    unit: "Layanan",
    label: "Kreatif & Digital Terkurasi",
    detail:
      "Branding, kemasan, konten bulanan, UI/UX, toko marketplace, audit usability, workshop & web.",
    sourceTag: "Katalog RGK",
    href: "/#layanan",
    accent: "#D30B40",
    textOnAccent: "#FFFFFF",
  },
  {
    id: "structured-workflow",
    number: "04",
    value: "7",
    unit: "Tahap Kerja",
    label: "Pendampingan Terstruktur",
    detail:
      "Alur kerja transparan dari konsultasi awal, produksi, revisi, serah terima hingga evaluasi.",
    sourceTag: "Alur Kerja",
    href: "/#alur-kerja",
    accent: "#245B8F",
    textOnAccent: "#FFFFFF",
  },
];

export const clientTestimonials = [
  {
    id: "fresh-bite",
    projectId: "fresh-bite",
    projectUrl: "/portofolio/fresh-bite",
    monogram: "FB",
    clientName: "Fresh Bite",
    clientType: "UMKM Kuliner Kemasan",
    periodLabel: "Event Wisuda UNNES",
    status: "Proyek Nyata",
    accent: "#66CC69",
    textOnAccent: "#231F20",
    isDraftQuote: true,
    quoteStatusLabel: "Metrik Terverifikasi • Slot Kutipan Draf",
    caseSummary:
      "Pendampingan identitas visual, label kemasan siap cetak, materi konten bulanan, serta aktivasi promo event wisuda UNNES hingga seluruh stok terjual habis.",
    draftQuotePlaceholder:
      "Slot kutipan langsung pemilik Fresh Bite — siap diisi testimoni verbatim klien tanpa mengubah metrik proyek nyata di kartu ini.",
    testimonialNote:
      "Catatan Transparansi: Seluruh angka penjualan (87 unit, 100% habis terjual, omzet Rp767.000, margin ~25%) berasal dari dokumentasi proyek nyata Fresh Bite. Kolom kutipan bertanda draf agar tidak menampilkan kutipan rekaan sebelum konfirmasi verbatim klien.",
    servicesUsed: [
      "Logo & Identitas Visual",
      "Desain Kemasan & Label",
      "Paket Konten Bulanan",
      "Desain Promo & Event",
    ],
    metrics: [
      { value: "87", label: "Produk / Paket Terjual" },
      { value: "100%", label: "Habis Terjual" },
      { value: "Rp767.000", label: "Omzet Tercatat" },
      { value: "~25%", label: "Margin Keuntungan" },
    ],
    beforeAfter: {
      before:
        "Kemasan polos tanpa label identitas yang seragam dan promosi belum terhubung ke momentum event wisuda secara visual.",
      after:
        "Hadir dengan identitas logo, label kemasan siap cetak, materi konten bulanan, serta promo tematik event wisuda UNNES: terjual 87 produk/paket (100% habis terjual, omzet Rp767.000, margin ~25%).",
    },
  },
  {
    id: "damar-catering",
    projectId: "damar-catering",
    projectUrl: "/portofolio/damar-catering",
    monogram: "DC",
    clientName: "Damar Catering",
    clientType: "UMKM Kuliner & Katering",
    periodLabel: "Desember 2024",
    status: "Proyek Nyata",
    accent: "#E5E56E",
    textOnAccent: "#231F20",
    isDraftQuote: true,
    quoteStatusLabel: "Metrik Terverifikasi • Slot Kutipan Draf",
    caseSummary:
      "Produksi 4 poster promosi media sosial untuk dua menu unggulan — Ayam Suwir Sambal Balado dan Ayam Suwir Salted Egg — masing-masing dalam dua eksplorasi tata letak.",
    draftQuotePlaceholder:
      "Slot kutipan langsung pemilik Damar Catering — siap diisi testimoni verbatim klien atas 4 poster promo menu Desember 2024.",
    testimonialNote:
      "Catatan Transparansi: Rincian 4 poster menu, varian Ayam Suwir Sambal Balado & Salted Egg, harga Rp15.000/pc, dan jadwal promo 12–15 Desember 2024 bersumber dari studi kasus nyata Damar Catering. Kolom kutipan berstatus draf template hingga kutipan tertulis klien diterima.",
    servicesUsed: [
      "Desain Promo & Event",
      "Paket Konten Bulanan",
      "Logo & Identitas Visual",
    ],
    metrics: [
      { value: "4 Poster", label: "Materi Promosi Menu" },
      { value: "2 Varian", label: "Menu Unggulan" },
      { value: "2 Layout", label: "Eksplorasi Komposisi" },
      { value: "Rp15rb/pc", label: "Info Harga Jelas" },
    ],
    beforeAfter: {
      before:
        "Foto hidangan tanpa bingkai identitas katering, hierarki tipografi promo, maupun penanda jadwal ketersediaan.",
      after:
        "Tersedia 4 materi poster terkurasi dengan identitas Damar Catering, harga Rp15.000/pc yang menonjol, serta jadwal promo 12–15 Desember 2024.",
    },
  },
];

export const conceptCaseHighlight = {
  id: "kalola",
  projectId: "kalola",
  projectUrl: "/portofolio/kalola",
  monogram: "KL",
  title: "Kalola",
  clientType: "Konsep Aplikasi Manajemen Usaha UMKM",
  periodLabel: "Eksplorasi Konsep Desain",
  status: "Konsep",
  accent: "#245B8F",
  summary:
    "Seri 5 frame narasi promosi media sosial dan preview mockup antarmuka aplikasi manajemen stok, kasir, serta arus kas UMKM.",
  transparencyNote:
    "Proyek berstatus Eksplorasi Konsep internal (bukan testimoni klien komersial aktif), ditampilkan secara transparan untuk menunjukkan pendekatan pemecahan masalah UMKM.",
  metrics: [
    { value: "5 Frame", label: "Seri Materi Promosi" },
    { value: "Konsep UI", label: "Mockup Aplikasi" },
  ],
  beforeAfter: {
    before:
      "Konsep awal berupa ide fitur manajemen usaha tanpa alur visual promosi yang terstruktur.",
    after:
      "Tersusun sebagai seri 5 frame materi promosi yang runtut dan konsep UI mockup aplikasi yang komunikatif bagi pelaku UMKM.",
  },
};
